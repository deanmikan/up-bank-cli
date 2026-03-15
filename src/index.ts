#!/usr/bin/env bun

import { accounts } from "./commands/accounts.js"
import { transactions } from "./commands/transactions.js"
import { ping } from "./commands/ping.js"

const args = process.argv.slice(2)
const command = args[0]
const commandArgs = args.slice(1)

if (!command || command === "--help" || command === "-h") {
  console.log(`up-bank — Up Banking API CLI

Usage:
  up-bank accounts [options]              List accounts
  up-bank accounts <id> [options]         Get specific account
  up-bank transactions [options]          List transactions
  up-bank transactions <id> [options]     Get specific transaction
  up-bank ping                            Test API token

Options:
  --type <saver|transactional|home_loan>  Filter accounts by type
  --since <YYYY-MM-DD>                    Transactions since date
  --until <YYYY-MM-DD>                    Transactions until date
  --category <name>                       Filter by category
  --status <settled|held>                 Filter by status
  --limit <n>                             Max results
  --json                                  Output raw JSON
  --help, -h                              Show help

Environment:
  UP_BANK_API_TOKEN  Required. Personal access token from api.up.com.au`)
  process.exit(0)
}

const commands: Record<string, (argv: string[]) => Promise<void>> = {
  accounts,
  transactions,
  ping,
}

const handler = commands[command]
if (!handler) {
  console.error(`Unknown command: ${command}. Run 'up-bank --help' for usage.`)
  process.exit(1)
}

await handler(commandArgs)
