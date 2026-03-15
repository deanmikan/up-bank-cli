import { describe, expect, it } from "bun:test"
import { formatTransaction, formatTransactionList } from "../src/commands/transactions.js"

const mockTxn = {
  id: "txn-123",
  attributes: {
    description: "Woolworths Metro",
    message: null,
    status: "SETTLED",
    amount: {
      currencyCode: "AUD",
      value: "-42.50",
      valueInBaseUnits: -4250,
    },
    settledAt: "2026-03-14T10:30:00+11:00",
    createdAt: "2026-03-14T10:25:00+11:00",
    cardPurchaseMethod: { method: "CONTACTLESS" },
  },
  relationships: {
    category: {
      data: { id: "groceries", type: "categories" },
    },
  },
}

describe("formatTransaction", () => {
  it("formats a settled transaction", () => {
    const result = formatTransaction(mockTxn)
    expect(result).toContain("Woolworths Metro")
    expect(result).toContain("-$42.50")
  })
})

describe("formatTransactionList", () => {
  it("formats a list of transactions", () => {
    const result = formatTransactionList([mockTxn])
    expect(result).toContain("Woolworths Metro")
  })

  it("handles empty list", () => {
    const result = formatTransactionList([])
    expect(result).toContain("No transactions found")
  })
})
