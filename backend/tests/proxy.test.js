const request = require("supertest")
const app = require("../app")

describe("Render reverse proxy configuration", () => {
  test("trusts exactly one proxy hop before auth rate limiting runs", async () => {
    expect(app.get("trust proxy")).toBe(1)

    const response = await request(app)
      .post("/api/auth/login")
      .set("X-Forwarded-For", "198.51.100.25")
      .send({})

    // The request reaches login validation, rather than failing in the limiter
    // with ERR_ERL_UNEXPECTED_X_FORWARDED_FOR.
    expect(response.status).toBe(400)
    expect(response.body).toMatchObject({ success: false })
  })
})
