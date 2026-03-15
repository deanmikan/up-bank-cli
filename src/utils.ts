const BASE_URL = "https://api.up.com.au/api/v1"

export function getApiToken(): string {
  const token = process.env.UP_BANK_API_TOKEN
  if (!token) {
    console.error("Error: UP_BANK_API_TOKEN environment variable is required.")
    console.error("Generate a token at https://api.up.com.au")
    process.exit(1)
  }
  return token
}

export function parseArgs(argv: string[]): { positional: string[]; flags: Record<string, string> } {
  const positional: string[] = []
  const flags: Record<string, string> = {}
  let i = 0
  while (i < argv.length) {
    const arg = argv[i]
    if (arg.startsWith("--")) {
      const key = arg.slice(2)
      const next = argv[i + 1]
      if (next && !next.startsWith("--")) {
        flags[key] = next
        i += 2
      } else {
        flags[key] = "true"
        i += 1
      }
    } else {
      positional.push(arg)
      i += 1
    }
  }
  return { positional, flags }
}

export async function apiRequest(
  path: string,
  params?: Record<string, string>,
): Promise<any> {
  const token = getApiToken()
  const url = new URL(`${BASE_URL}${path}`)
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      url.searchParams.set(key, value)
    }
  }

  const response = await fetch(url.toString(), {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    },
  })

  if (response.status === 401) {
    console.error("Error: Invalid or expired token. Regenerate at https://api.up.com.au")
    process.exit(1)
  }
  if (response.status === 429) {
    console.error("Error: Rate limited. Try again shortly.")
    process.exit(1)
  }
  if (!response.ok) {
    const body = await response.text()
    console.error(`Error: Up API returned ${response.status}: ${body}`)
    process.exit(1)
  }

  return response.json()
}

/** Fetch all pages up to a limit, following cursor-based pagination */
export async function apiRequestPaginated(
  path: string,
  params?: Record<string, string>,
  limit?: number,
): Promise<any[]> {
  const firstPage = await apiRequest(path, { ...params, "page[size]": "100" })
  let allData = firstPage.data ?? []
  let nextUrl = firstPage.links?.next

  while (nextUrl && (!limit || allData.length < limit)) {
    const response = await fetch(nextUrl, {
      headers: {
        Authorization: `Bearer ${getApiToken()}`,
        Accept: "application/json",
      },
    })
    if (!response.ok) break
    const page = await response.json()
    allData = allData.concat(page.data ?? [])
    nextUrl = page.links?.next
  }

  if (limit) allData = allData.slice(0, limit)
  return allData
}
