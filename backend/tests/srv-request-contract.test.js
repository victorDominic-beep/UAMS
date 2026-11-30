jest.mock("../config/prisma", () => ({
  user: { findUnique: jest.fn() },
}))
jest.mock("../modules/audit/services/auditService", () => ({
  recordAudit: jest.fn().mockResolvedValue(null),
}))
jest.mock("../modules/intake/services/srvService", () => ({
  createSrv: jest.fn(),
  listSrvs: jest.fn(),
  getSrv: jest.fn(),
  updateSrv: jest.fn(),
  submitSrv: jest.fn(),
  approveSrv: jest.fn(),
  rejectSrv: jest.fn(),
}))

const express = require("express")
const request = require("supertest")
const jwt = require("jsonwebtoken")
const prisma = require("../config/prisma")
const service = require("../modules/intake/services/srvService")
const srvRoutes = require("../modules/intake/routes/srvRoutes")
const { errorHandler } = require("../middleware/errorHandler")

const JWT_SECRET = "srv-request-regression-test-secret-32-characters"
const departmentId = "a3d9cf34-4311-4df7-a8a0-5c010b470001"
const categoryId = "e5ddc47d-1c1f-4a09-96c7-6e6a1ff80002"
const app = express()
app.use(express.json())
app.use("/api/srv", srvRoutes)
app.use(errorHandler)

const actor = (id, roleName) => ({
  id,
  isActive: true,
  departmentId,
  roles: [{ revokedAt: null, role: { name: roleName } }],
})

const tokenFor = (id) => jwt.sign({ sub: id }, JWT_SECRET)

const validBody = {
  departmentId,
  vendorName: "Example supplier",
  receivedDate: "2026-11-30",
  lineItems: [{
    description: "Desktop computer",
    quantity: 1,
    unitCost: 120000,
    assetCategoryId: categoryId,
    assetType: "Movable",
    isDepreciable: true,
  }],
}

describe("SRV create API request contract", () => {
  beforeAll(() => {
    process.env.JWT_SECRET = JWT_SECRET
    prisma.user.findUnique.mockImplementation(async ({ where }) => {
      if (where.id === "store-1") return actor("store-1", "STORE_OFFICER")
      if (where.id === "auditor-1") return actor("auditor-1", "INTERNAL_AUDITOR")
      return null
    })
  })

  beforeEach(() => {
    service.createSrv.mockReset()
    service.createSrv.mockResolvedValue({ id: "srv-1", status: "DRAFT" })
  })

  test("authorized Store Officer creates a draft SRV with the complete schema payload", async () => {
    const response = await request(app)
      .post("/api/srv")
      .set("Authorization", `Bearer ${tokenFor("store-1")}`)
      .send(validBody)
      .expect(201)

    expect(response.body.data).toEqual({ id: "srv-1", status: "DRAFT" })
    expect(service.createSrv).toHaveBeenCalledWith(
      expect.objectContaining({ departmentId, vendorName: "Example supplier" }),
      expect.objectContaining({ id: "store-1" }),
      expect.any(String),
    )
  })

  test("missing department and invalid required line-item fields return validation details", async () => {
    const missingDepartment = await request(app)
      .post("/api/srv")
      .set("Authorization", `Bearer ${tokenFor("store-1")}`)
      .send({ ...validBody, departmentId: undefined })
      .expect(400)
    expect(missingDepartment.body.error).toBe("Invalid request")
    expect(missingDepartment.body.details).toEqual(expect.arrayContaining([
      expect.objectContaining({ field: "departmentId" }),
    ]))

    const invalidQuantity = await request(app)
      .post("/api/srv")
      .set("Authorization", `Bearer ${tokenFor("store-1")}`)
      .send({ ...validBody, lineItems: [{ ...validBody.lineItems[0], quantity: 0 }] })
      .expect(400)
    expect(invalidQuantity.body.details).toEqual(expect.arrayContaining([
      expect.objectContaining({ field: "lineItems.0.quantity" }),
    ]))
    expect(service.createSrv).not.toHaveBeenCalled()
  })

  test("a role without SRV create permission is rejected before service execution", async () => {
    await request(app)
      .post("/api/srv")
      .set("Authorization", `Bearer ${tokenFor("auditor-1")}`)
      .send(validBody)
      .expect(403)
    expect(service.createSrv).not.toHaveBeenCalled()
  })
})
