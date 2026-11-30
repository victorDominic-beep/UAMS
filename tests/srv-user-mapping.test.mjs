import assert from "node:assert/strict"
import { createRequire } from "node:module"
import test from "node:test"
import { mapApiUser } from "../src/services/userMapper.js"

const require = createRequire(import.meta.url)
const { createSrvSchema } = require("../backend/modules/intake/validation/srvSchemas.js")

const departmentId = "a3d9cf34-4311-4df7-a8a0-5c010b470001"
const categoryId = "e5ddc47d-1c1f-4a09-96c7-6e6a1ff80002"

test("maps the nested login department ID for the SRV create payload", () => {
  const user = mapApiUser({
    id: "store-1",
    fullName: "Store Officer",
    isActive: true,
    department: { id: departmentId, name: "Central Stores", code: "DEMO" },
    roles: [{ name: "STORE_OFFICER", displayName: "Store Officer" }],
  })

  assert.equal(user.departmentId, departmentId)
  assert.equal(user.department, "Central Stores")

  const result = createSrvSchema.safeParse({
    departmentId: user.departmentId,
    vendorName: "Example supplier",
    receivedDate: "2026-11-30",
    lineItems: [{
      description: "Desktop computer",
      quantity: 1,
      unitCost: 120000,
      assetCategoryId: categoryId,
      assetType: "Movable",
      usefulLifeYears: null,
      isDepreciable: true,
    }],
  })
  assert.equal(result.success, true)
})

test("the SRV API rejects missing department and malformed category references as validation errors", () => {
  const base = {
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
  const missingDepartment = createSrvSchema.safeParse(base)
  assert.equal(missingDepartment.success, false)
  assert.ok(missingDepartment.error.issues.some((issue) => issue.path[0] === "departmentId"))

  const invalidCategory = createSrvSchema.safeParse({
    ...base,
    departmentId,
    lineItems: [{ ...base.lineItems[0], assetCategoryId: "not-a-uuid" }],
  })
  assert.equal(invalidCategory.success, false)
  assert.ok(invalidCategory.error.issues.some((issue) => issue.path.join(".") === "lineItems.0.assetCategoryId"))
})
