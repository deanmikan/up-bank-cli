# up-bank-cli

CLI for the [Up Banking API](https://developer.up.com.au/) — view accounts, balances, and transactions.

## Install

```bash
bun install -g up-bank-cli
```

## Setup

Generate a Personal Access Token at [api.up.com.au](https://api.up.com.au) and set it:

```bash
export UP_BANK_API_TOKEN="up:yeah:your-token-here"
```

## Commands

```bash
up-bank accounts                    # List all accounts
up-bank accounts --type saver       # Filter by type
up-bank transactions                # Recent transactions
up-bank transactions --since 2026-03-01 --until 2026-03-15
up-bank transactions --category groceries --limit 10
up-bank ping                        # Test token
```

Add `--json` to any command for raw JSON output.
