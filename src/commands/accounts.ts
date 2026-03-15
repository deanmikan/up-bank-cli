import { parseArgs, apiRequest } from "../utils.js"

function formatMoney(value: string, currencyCode: string): string {
  const num = Number.parseFloat(value)
  return num.toLocaleString("en-AU", { style: "currency", currency: currencyCode })
}

export function formatAccount(account: any): string {
  const a = account.attributes
  const balance = formatMoney(a.balance.value, a.balance.currencyCode)
  return `${a.displayName} (${a.accountType})\n  Balance: ${balance}\n  Owner: ${a.ownershipType}`
}

export function formatAccountList(accounts: any[]): string {
  if (accounts.length === 0) return "No accounts found."
  return accounts
    .map((acc) => {
      const a = acc.attributes
      const balance = formatMoney(a.balance.value, a.balance.currencyCode)
      return `  ${a.displayName.padEnd(25)} ${a.accountType.padEnd(16)} ${balance}`
    })
    .join("\n")
}

export async function accounts(argv: string[]) {
  const { positional, flags } = parseArgs(argv)

  if (flags.help === "true" || flags.h === "true") {
    console.log(`Usage:
  up-bank accounts [--type saver|transactional|home_loan] [--json]
  up-bank accounts <id> [--json]`)
    process.exit(0)
  }

  const json = flags.json === "true"
  const accountId = positional[0]

  if (accountId) {
    // Get specific account
    const response = await apiRequest(`/accounts/${accountId}`)
    if (json) {
      console.log(JSON.stringify(response, null, 2))
    } else {
      console.log(formatAccount(response.data))
    }
    return
  }

  // List accounts
  const params: Record<string, string> = {}
  if (flags.type) {
    params["filter[accountType]"] = flags.type.toUpperCase()
  }

  const response = await apiRequest("/accounts", params)
  if (json) {
    console.log(JSON.stringify(response, null, 2))
  } else {
    console.log(formatAccountList(response.data))
  }
}
