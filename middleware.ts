import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  // Clone the response
  const response = NextResponse.next()

  // Security Headers
  const headers = response.headers

  // Content Security Policy (CSP)
  // Note: Adjust this based on your actual needs
  const cspDirectives = [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' 'unsafe-eval'", // unsafe-eval needed for Next.js dev mode
    "style-src 'self' 'unsafe-inline'", // unsafe-inline needed for styled components
    "img-src 'self' data: blob: https:",
    "font-src 'self' data:",
    "connect-src 'self' https:",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join("; ")

  headers.set("Content-Security-Policy", cspDirectives)

  // Prevent the site from being embedded in iframes (Clickjacking protection)
  headers.set("X-Frame-Options", "DENY")

  // Prevent MIME type sniffing
  headers.set("X-Content-Type-Options", "nosniff")

  // Enable XSS protection in older browsers
  headers.set("X-XSS-Protection", "1; mode=block")

  // Referrer Policy - only send origin when navigating to other origins
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin")

  // Permissions Policy (formerly Feature Policy)
  // Disable potentially dangerous features
  headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  )

  // Strict-Transport-Security (HSTS)
  // Only enable in production with HTTPS
  if (process.env.NODE_ENV === "production") {
    headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains; preload")
  }

  // Remove X-Powered-By header (also handled in next.config.mjs)
  headers.delete("X-Powered-By")

  return response
}

// Configure which routes should use this middleware
export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (public directory)
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.png$|.*\\.jpg$|.*\\.jpeg$|.*\\.gif$|.*\\.svg$).*)",
  ],
}
