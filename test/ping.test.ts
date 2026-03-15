import { describe, expect, it } from "bun:test"

describe("ping command", () => {
  it("exports a ping function", async () => {
    const { ping } = await import("../src/commands/ping.js")
    expect(typeof ping).toBe("function")
  })
})
