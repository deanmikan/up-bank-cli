import { apiRequest } from "../utils.js"

export async function ping(_argv: string[]) {
  try {
    const response = await apiRequest("/util/ping")
    const meta = response.meta ?? {}
    console.log(`✓ Authenticated — ${meta.statusEmoji ?? "🙂"}`)
  } catch {
    // apiRequest already handles error output and process.exit(1)
  }
}
