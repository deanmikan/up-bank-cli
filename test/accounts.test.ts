import { describe, expect, it } from "bun:test"
import { formatAccount, formatAccountList } from "../src/commands/accounts.js"

const mockAccount = {
  id: "abc-123",
  attributes: {
    displayName: "Spending",
    accountType: "TRANSACTIONAL",
    ownershipType: "INDIVIDUAL",
    balance: {
      currencyCode: "AUD",
      value: "1234.56",
      valueInBaseUnits: 123456,
    },
    createdAt: "2026-01-01T00:00:00+11:00",
  },
}

describe("formatAccount", () => {
  it("formats a single account", () => {
    const result = formatAccount(mockAccount)
    expect(result).toContain("Spending")
    expect(result).toContain("$1,234.56")
    expect(result).toContain("TRANSACTIONAL")
  })
})

describe("formatAccountList", () => {
  it("formats multiple accounts", () => {
    const result = formatAccountList([mockAccount])
    expect(result).toContain("Spending")
    expect(result).toContain("$1,234.56")
  })

  it("handles empty list", () => {
    const result = formatAccountList([])
    expect(result).toContain("No accounts found")
  })
})
