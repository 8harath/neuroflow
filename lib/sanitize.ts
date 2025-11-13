import DOMPurify from "dompurify"

/**
 * Sanitize HTML content to prevent XSS attacks
 * @param dirty - The potentially unsafe HTML string
 * @returns Sanitized HTML string safe for rendering
 */
export function sanitizeHtml(dirty: string): string {
  if (typeof window === "undefined") {
    // Server-side: return as-is (will be sanitized client-side)
    return dirty
  }

  return DOMPurify.sanitize(dirty, {
    ALLOWED_TAGS: ["b", "i", "em", "strong", "u", "br", "p"],
    ALLOWED_ATTR: [],
  })
}

/**
 * Sanitize plain text input (strips all HTML)
 * @param input - The user input string
 * @returns Plain text with HTML stripped
 */
export function sanitizeText(input: string): string {
  if (typeof window === "undefined") {
    // Server-side: basic sanitization
    return input.replace(/<[^>]*>/g, "")
  }

  return DOMPurify.sanitize(input, {
    ALLOWED_TAGS: [],
    ALLOWED_ATTR: [],
  })
}

/**
 * Validate and sanitize user input for node labels, descriptions, etc.
 * @param input - The raw user input
 * @param maxLength - Maximum allowed length (default: 1000)
 * @returns Sanitized and validated string
 */
export function sanitizeUserInput(input: string, maxLength: number = 1000): string {
  // Trim whitespace
  let sanitized = input.trim()

  // Strip HTML
  sanitized = sanitizeText(sanitized)

  // Limit length
  if (sanitized.length > maxLength) {
    sanitized = sanitized.substring(0, maxLength)
  }

  return sanitized
}

/**
 * Validate and sanitize array of tags
 * @param tags - Array of tag strings
 * @param maxTags - Maximum number of tags (default: 10)
 * @param maxTagLength - Maximum length per tag (default: 50)
 * @returns Sanitized array of tags
 */
export function sanitizeTags(
  tags: string[],
  maxTags: number = 10,
  maxTagLength: number = 50,
): string[] {
  return tags
    .slice(0, maxTags) // Limit number of tags
    .map((tag) => sanitizeUserInput(tag, maxTagLength))
    .filter((tag) => tag.length > 0) // Remove empty tags
}
