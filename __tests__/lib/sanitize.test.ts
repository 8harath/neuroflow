import { describe, it, expect, beforeEach } from "vitest"
import { sanitizeText, sanitizeUserInput, sanitizeTags } from "@/lib/sanitize"

// Mock DOMPurify for server-side tests
if (typeof window === "undefined") {
  global.window = {} as any
}

describe("Sanitization", () => {
  describe("sanitizeText", () => {
    it("should strip HTML tags", () => {
      const input = "<script>alert('xss')</script>Hello"
      const result = sanitizeText(input)
      expect(result).not.toContain("<script>")
      expect(result).not.toContain("</script>")
    })

    it("should handle plain text without changes", () => {
      const input = "Plain text without HTML"
      const result = sanitizeText(input)
      expect(result).toBe(input)
    })

    it("should remove all HTML tags", () => {
      const input = "<div><p>Text</p></div>"
      const result = sanitizeText(input)
      expect(result).not.toContain("<div>")
      expect(result).not.toContain("<p>")
    })
  })

  describe("sanitizeUserInput", () => {
    it("should trim whitespace", () => {
      const input = "  Hello World  "
      const result = sanitizeUserInput(input)
      expect(result).toBe("Hello World")
    })

    it("should strip HTML", () => {
      const input = "<b>Bold text</b>"
      const result = sanitizeUserInput(input)
      expect(result).not.toContain("<b>")
      expect(result).not.toContain("</b>")
    })

    it("should limit length to maxLength", () => {
      const input = "a".repeat(2000)
      const result = sanitizeUserInput(input, 100)
      expect(result.length).toBe(100)
    })

    it("should handle default max length of 1000", () => {
      const input = "a".repeat(2000)
      const result = sanitizeUserInput(input)
      expect(result.length).toBe(1000)
    })

    it("should handle empty strings", () => {
      const result = sanitizeUserInput("")
      expect(result).toBe("")
    })

    it("should remove XSS attempts", () => {
      const maliciousInputs = [
        "<img src=x onerror=alert('xss')>",
        "<script>alert('xss')</script>",
        "javascript:alert('xss')",
        "<iframe src='evil.com'></iframe>",
      ]

      maliciousInputs.forEach((input) => {
        const result = sanitizeUserInput(input)
        expect(result).not.toContain("<script>")
        expect(result).not.toContain("onerror")
        expect(result).not.toContain("<iframe>")
      })
    })
  })

  describe("sanitizeTags", () => {
    it("should sanitize array of tags", () => {
      const tags = ["  tag1  ", "tag2", "<script>xss</script>"]
      const result = sanitizeTags(tags)
      // Script tag becomes empty after sanitization and is filtered out
      expect(result).toHaveLength(2)
      expect(result[0]).toBe("tag1")
      expect(result[1]).toBe("tag2")
    })

    it("should limit number of tags to maxTags", () => {
      const tags = Array(20).fill("tag")
      const result = sanitizeTags(tags, 5)
      expect(result).toHaveLength(5)
    })

    it("should limit tag length to maxTagLength", () => {
      const tags = ["a".repeat(100)]
      const result = sanitizeTags(tags, 10, 20)
      expect(result[0].length).toBe(20)
    })

    it("should remove empty tags", () => {
      const tags = ["tag1", "", "   ", "tag2"]
      const result = sanitizeTags(tags)
      expect(result).toHaveLength(2)
      expect(result).toContain("tag1")
      expect(result).toContain("tag2")
    })

    it("should handle empty array", () => {
      const result = sanitizeTags([])
      expect(result).toHaveLength(0)
    })

    it("should use default limits (10 tags, 50 chars each)", () => {
      const tags = Array(15)
        .fill("")
        .map((_, i) => `tag${i}`)
      const result = sanitizeTags(tags)
      expect(result.length).toBeLessThanOrEqual(10)
    })
  })
})
