import { describe, expect, it } from "bun:test"
import { parseArgs } from "../src/utils.js"

describe("parseArgs", () => {
  it("parses positional arguments", () => {
    const result = parseArgs(["accounts", "abc-123"])
    expect(result.positional).toEqual(["accounts", "abc-123"])
    expect(result.flags).toEqual({})
  })

  it("parses flags with values", () => {
    const result = parseArgs(["--since", "2026-03-01", "--limit", "20"])
    expect(result.flags).toEqual({ since: "2026-03-01", limit: "20" })
    expect(result.positional).toEqual([])
  })

  it("parses boolean flags (no value)", () => {
    const result = parseArgs(["--json"])
    expect(result.flags).toEqual({ json: "true" })
  })

  it("parses mixed positionals and flags", () => {
    const result = parseArgs(["abc-123", "--json", "--since", "2026-03-01"])
    expect(result.positional).toEqual(["abc-123"])
    expect(result.flags).toEqual({ json: "true", since: "2026-03-01" })
  })

  it("handles empty args", () => {
    const result = parseArgs([])
    expect(result.positional).toEqual([])
    expect(result.flags).toEqual({})
  })

  it("treats flag followed by another flag as boolean", () => {
    const result = parseArgs(["--json", "--verbose"])
    expect(result.flags).toEqual({ json: "true", verbose: "true" })
  })
})
