jest.mock("../config/prisma", () => ({
  user: { findUnique: jest.fn() },
}))
jest.mock("../modules/audit/services/auditService", () => ({
  recordAudit: jest.fn().mockResolvedValue(null),
}))
jest.mock("../modules/assets/services/assetService", () => ({
  listAssets: jest.fn().mockResolvedValue({ items: [], pagination: { page: 1, pageSize: 100, total: 0, totalPages: 1 } }),
}))
jest.mock("../modules/intake/services/srvService", () => ({
  listSrvs: jest.fn().mockResolvedValue({ items: [], pagination: { page: 1, pageSize: 25, total: 0, totalPages: 1 } }),
  getSrv: jest.fn().mockResolvedValue({ id: "srv-1" }),
}))
jest.mock("../modules/insurance/services/insuranceService", () => ({
  listPolicies: jest.fn().mockResolvedValue({ items: [], pagination: { page: 1, pageSize: 20, total: 0, totalPages: 1 } }),
  getPolicy: jest.fn(),
  createPolicy: jest.fn(),
  updatePolicy: jest.fn(),
}))

const express = require("express")
const request = require("supertest")
const jwt = require("jsonwebtoken")
const prisma = require("../config/prisma")
const { OFFICIAL_ROLES } = require("../config/roles")
const { errorHandler } = require("../middleware/errorHandler")
const assetRoutes = require("../modules/assets/routes/assetRoutes")
const srvRoutes = require("../modules/intake/routes/srvRoutes")
const insuranceRoutes = require("../modules/insurance/routes/insuranceRoutes")

const JWT_SECRET = "authorization-regression-test-secret-at-least-32-chars"
const roles = Object.keys(OFFICIAL_ROLES)
const app = express()
app.use(express.json())
app.use("/api/assets", assetRoutes)
app.use("/api/srv", srvRoutes)
app.use("/api/insurance", insuranceRoutes)
app.use(errorHandler)

function authFor(roleName) {
  const token = jwt.sign({ sub: roleName }, JWT_SECRET)
  return { Authorization: `Bearer ${token}` }
}

describe("UAMS section 9 authorization regressions", () => {
  beforeAll(() => {
    process.env.JWT_SECRET = JWT_SECRET
    prisma.user.findUnique.mockImplementation(async ({ where }) => {
      const role = OFFICIAL_ROLES[where.id]
      return {
        id: where.id,
        isActive: true,
        departmentId: "department-1",
        roles: [{ revokedAt: null, role: { id: where.id, name: role.name, description: role.displayName } }],
      }
    })
  })

  test("all nine official roles can look up assets, including read-only System Administrator access", async () => {
    for (const roleName of roles) {
      await request(app).get("/api/assets").set(authFor(roleName)).expect(200)
      expect(OFFICIAL_ROLES[roleName].permissions).toContain("assets.read")
    }

    expect(OFFICIAL_ROLES.SYSTEM_ADMINISTRATOR.permissions).toEqual(expect.arrayContaining([
      "assets.read", "users.manage", "roles.manage", "access.manage",
    ]))
    expect(OFFICIAL_ROLES.SYSTEM_ADMINISTRATOR.permissions).not.toEqual(expect.arrayContaining([
      "srv.create", "srv.edit", "srv.approve", "siv.create", "assets.move", "maintenance.log",
      "depreciation.run", "capital_addition.flag", "writeoff.bursar.approve", "writeoff.vc.approve",
    ]))
  })

  test("SRV lists and details require asset lookup plus an operational or audit role", async () => {
    const allowedRoles = new Set(["STORE_OFFICER", "BURSARY_ASSET_ACCOUNTANT", "INTERNAL_AUDITOR"])
    for (const roleName of roles) {
      const expectedStatus = allowedRoles.has(roleName) ? 200 : 403
      await request(app).get("/api/srv").set(authFor(roleName)).expect(expectedStatus)
      await request(app).get("/api/srv/srv-1").set(authFor(roleName)).expect(expectedStatus)
    }
  })

  test("Works and Bursary Asset Accountant can manage insurance, while other roles cannot", async () => {
    expect(OFFICIAL_ROLES.BURSARY_ASSET_ACCOUNTANT.permissions).toContain("insurance.track")
    for (const roleName of ["WORKS_INSPECTION_OFFICER", "BURSARY_ASSET_ACCOUNTANT"]) {
      // Invalid payloads stop at validation after both authorization checks;
      // no policy service or database write is reached.
      await request(app).post("/api/insurance").set(authFor(roleName)).send({}).expect(400)
      await request(app).patch("/api/insurance/policy-1").set(authFor(roleName)).send({}).expect(400)
    }

    await request(app).post("/api/insurance").set(authFor("STORE_OFFICER")).send({}).expect(403)
    await request(app).patch("/api/insurance/policy-1").set(authFor("BURSAR")).send({}).expect(403)
  })
})
