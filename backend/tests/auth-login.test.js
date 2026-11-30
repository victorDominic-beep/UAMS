jest.mock("../config/prisma", () => ({ user: { findFirst: jest.fn() } }))
jest.mock("../modules/audit/services/auditService", () => ({ recordAudit: jest.fn().mockResolvedValue(null) }))

const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const prisma = require("../config/prisma")
const auditService = require("../modules/audit/services/auditService")
const authService = require("../modules/auth/services/authService")
const { errorHandler } = require("../middleware/errorHandler")

const JWT_SECRET = "auth-login-regression-test-secret-at-least-32-chars"
const PASSWORD = "SecureAdminPassword@2026"

describe("authentication login", () => {
  let originalJwtSecret
  let originalJwtExpiresIn
  let user

  beforeEach(async () => {
    originalJwtSecret = process.env.JWT_SECRET
    originalJwtExpiresIn = process.env.JWT_EXPIRES_IN
    process.env.JWT_SECRET = JWT_SECRET
    process.env.JWT_EXPIRES_IN = "8h"
    user = {
      id: "admin-id",
      staffNumber: "PRES-ADMIN",
      email: "admin@example.invalid",
      fullName: "Presentation Administrator",
      isActive: true,
      passwordHash: await bcrypt.hash(PASSWORD, authService.BCRYPT_COST),
      department: null,
      roles: [{
        assignedAt: new Date("2026-11-30T00:00:00.000Z"),
        role: { id: "admin-role-id", name: "SYSTEM_ADMINISTRATOR", description: "System Administrator" },
      }],
    }
    prisma.user.findFirst.mockReset().mockResolvedValue(user)
    auditService.recordAudit.mockClear().mockResolvedValue(null)
  })

  afterEach(() => {
    if (originalJwtSecret === undefined) delete process.env.JWT_SECRET
    else process.env.JWT_SECRET = originalJwtSecret
    if (originalJwtExpiresIn === undefined) delete process.env.JWT_EXPIRES_IN
    else process.env.JWT_EXPIRES_IN = originalJwtExpiresIn
  })

  test("logs in a bcrypt-hashed bootstrap administrator and signs a valid token", async () => {
    const result = await authService.login({ username: "PRES-ADMIN", password: PASSWORD, ipAddress: "203.0.113.10" })

    expect(prisma.user.findFirst).toHaveBeenCalledWith(expect.objectContaining({
      where: expect.objectContaining({ isActive: true }),
      include: expect.objectContaining({ roles: expect.any(Object) }),
    }))
    expect(result.user).toMatchObject({ id: user.id, staffNumber: user.staffNumber, roles: [{ name: "SYSTEM_ADMINISTRATOR" }] })
    expect(result.user).not.toHaveProperty("passwordHash")
    expect(jwt.verify(result.token, JWT_SECRET)).toMatchObject({ sub: user.id, roles: ["SYSTEM_ADMINISTRATOR"] })
    expect(auditService.recordAudit).toHaveBeenCalledWith(expect.objectContaining({ actionType: "LOGIN", userId: user.id }))
  })

  test("rejects an incorrect password as an authentication failure", async () => {
    await expect(authService.login({ username: "PRES-ADMIN", password: "WrongPassword@2026" }))
      .rejects.toMatchObject({ statusCode: 401, message: "Invalid username or password" })
  })

  test("propagates database query failures for server diagnostics", async () => {
    prisma.user.findFirst.mockRejectedValue(new Error("database unavailable"))
    await expect(authService.login({ username: "PRES-ADMIN", password: PASSWORD }))
      .rejects.toThrow("database unavailable")
  })

  test("fails safely when JWT signing configuration is absent", async () => {
    delete process.env.JWT_SECRET
    await expect(authService.login({ username: "PRES-ADMIN", password: PASSWORD }))
      .rejects.toThrow()
  })

  test("uses the validated eight-hour default when JWT_EXPIRES_IN is omitted", async () => {
    delete process.env.JWT_EXPIRES_IN
    const result = await authService.login({ username: "PRES-ADMIN", password: PASSWORD })
    const payload = jwt.verify(result.token, JWT_SECRET)
    expect(payload.exp - payload.iat).toBe(8 * 60 * 60)
  })

  test("logs a redacted production stack while keeping the client response generic", () => {
    const originalNodeEnv = process.env.NODE_ENV
    process.env.NODE_ENV = "production"
    const log = jest.spyOn(console, "error").mockImplementation(() => {})
    const res = { headersSent: false, status: jest.fn().mockReturnThis(), json: jest.fn() }
    const req = {
      method: "POST",
      originalUrl: "/api/auth/login",
      body: { password: PASSWORD },
      get: () => undefined,
    }
    const hash = user.passwordHash
    const token = jwt.sign({ sub: user.id }, JWT_SECRET)
    const error = new Error(`failed ${PASSWORD} ${hash} ${token} ${JWT_SECRET}`)

    errorHandler(error, req, res, jest.fn())

    expect(log).toHaveBeenCalledWith("Unhandled application error", expect.objectContaining({
      path: "/api/auth/login",
      stack: expect.stringContaining("[REDACTED]"),
    }))
    const serializedLog = JSON.stringify(log.mock.calls)
    expect(serializedLog).not.toContain(PASSWORD)
    expect(serializedLog).not.toContain(hash)
    expect(serializedLog).not.toContain(token)
    expect(serializedLog).not.toContain(JWT_SECRET)
    expect(res.status).toHaveBeenCalledWith(500)
    expect(res.json).toHaveBeenCalledWith({ success: false, error: "Internal server error" })

    log.mockRestore()
    if (originalNodeEnv === undefined) delete process.env.NODE_ENV
    else process.env.NODE_ENV = originalNodeEnv
  })
})
