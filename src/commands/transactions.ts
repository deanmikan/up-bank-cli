import { parseArgs, apiRequest, apiRequestPaginated } from "../utils.js"

function formatMoney(value: string, currencyCode: string): string {
  const num = Number.parseFloat(value)
  const formatted = Math.abs(num).toLocaleString("en-AU", {
    style: "currency",
    currency: currencyCode,
  })
  return num < 0 ? `-${formatted}` : `+${formatted}`
}

function formatDate(iso: string | null): string {
  if (!iso) return "pending"
  const d = new Date(iso)
  return d.toLocaleDateString("en-AU", { day: "2-digit", month: "short", year: "numeric" })
}

export function formatTransaction(txn: any): string {
  const a = txn.attributes
  const amount = formatMoney(a.amount.value, a.amount.currencyCode)
  const date = formatDate(a.settledAt ?? a.createdAt)
  const category = txn.relationships?.category?.data?.id ?? ""
  const status = a.status === "HELD" ? " [HELD]" : ""
  return `${date}  ${amount.padStart(12)}  ${a.description}${status}${category ? `  (${category})` : ""}`
}

export function formatTransactionList(transactions: any[]): string {
  if (transactions.length === 0) return "No transactions found."
  return transactions.map(formatTransaction).join("\n")
}

export async function transactions(argv: string[]) {
  const { positional, flags } = parseArgs(argv)

  if (flags.help === "true" || flags.h === "true") {
    console.log(`Usage:
  up-bank transactions [options]
  up-bank transactions <id> [--json]

Options:
  --since <YYYY-MM-DD>   Filter from date
  --until <YYYY-MM-DD>   Filter to date
  --category <name>      Filter by category
  --status <settled|held> Filter by status
  --limit <n>            Max results (default: 50)
  --json                 Output raw JSON`)
    process.exit(0)
  }

  const json = flags.json === "true"
  const txnId = positional[0]

  if (txnId) {
    const response = await apiRequest(`/transactions/${txnId}`)
    if (json) {
      console.log(JSON.stringify(response, null, 2))
    } else {
      console.log(formatTransaction(response.data))
    }
    return
  }

  // Build filter params
  const params: Record<string, string> = {}
  if (flags.since) params["filter[since]"] = new Date(flags.since).toISOString()
  if (flags.until) params["filter[until]"] = new Date(flags.until).toISOString()
  if (flags.status) params["filter[status]"] = flags.status.toUpperCase()
  if (flags.category) params["filter[category]"] = flags.category

  const limit = flags.limit ? parseInt(flags.limit, 10) : 50
  const data = await apiRequestPaginated("/transactions", params, limit)

  if (json) {
    console.log(JSON.stringify({ data }, null, 2))
  } else {
    console.log(formatTransactionList(data))
  }
}
