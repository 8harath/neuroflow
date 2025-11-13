"use client"

import React, { Component, type ReactNode } from "react"
import { AlertTriangle, RefreshCcw, Home } from "lucide-react"

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
  errorInfo: React.ErrorInfo | null
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    }
  }

  static getDerivedStateFromError(error: Error): Partial<State> {
    return {
      hasError: true,
      error,
    }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // Log error to console
    console.error("ErrorBoundary caught an error:", error, errorInfo)

    // Update state with error details
    this.setState({
      error,
      errorInfo,
    })

    // TODO: Send error to monitoring service (e.g., Sentry)
    // Example: Sentry.captureException(error, { extra: errorInfo })
  }

  handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    })
  }

  handleReload = () => {
    window.location.reload()
  }

  handleGoHome = () => {
    window.location.href = "/"
  }

  render() {
    if (this.state.hasError) {
      // Custom fallback UI provided
      if (this.props.fallback) {
        return this.props.fallback
      }

      // Default error UI
      return (
        <div className="min-h-screen bg-black flex items-center justify-center p-4">
          <div className="max-w-2xl w-full bg-black/80 border border-red-500/50 rounded-lg p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-red-500/20 rounded-lg">
                <AlertTriangle className="h-8 w-8 text-red-500" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-red-500">Something went wrong</h1>
                <p className="text-gray-400 mt-1">
                  The application encountered an unexpected error
                </p>
              </div>
            </div>

            {/* Error details */}
            {this.state.error && (
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-white mb-2">Error Details:</h2>
                <div className="bg-black border border-red-500/30 rounded p-4 overflow-auto">
                  <p className="text-red-400 font-mono text-sm mb-2">
                    {this.state.error.toString()}
                  </p>
                  {this.state.errorInfo && (
                    <details className="mt-4">
                      <summary className="text-gray-400 cursor-pointer hover:text-white">
                        Component Stack Trace
                      </summary>
                      <pre className="text-xs text-gray-500 mt-2 overflow-auto">
                        {this.state.errorInfo.componentStack}
                      </pre>
                    </details>
                  )}
                </div>
              </div>
            )}

            {/* Help text */}
            <div className="mb-6 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded">
              <h3 className="text-yellow-500 font-semibold mb-2">What you can do:</h3>
              <ul className="text-gray-300 space-y-1 text-sm">
                <li>• Try refreshing the page</li>
                <li>• Clear your browser cache and reload</li>
                <li>• Check if your graph data is corrupted in localStorage</li>
                <li>• Contact support if the issue persists</li>
              </ul>
            </div>

            {/* Action buttons */}
            <div className="flex gap-4 flex-wrap">
              <button
                onClick={this.handleReset}
                className="flex items-center gap-2 px-4 py-2 bg-green-500/20 hover:bg-green-500/30 border border-green-500/50 text-green-400 rounded-lg transition-colors"
              >
                <RefreshCcw className="h-4 w-4" />
                Try Again
              </button>

              <button
                onClick={this.handleReload}
                className="flex items-center gap-2 px-4 py-2 bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/50 text-blue-400 rounded-lg transition-colors"
              >
                <RefreshCcw className="h-4 w-4" />
                Reload Page
              </button>

              <button
                onClick={this.handleGoHome}
                className="flex items-center gap-2 px-4 py-2 bg-gray-500/20 hover:bg-gray-500/30 border border-gray-500/50 text-gray-400 rounded-lg transition-colors"
              >
                <Home className="h-4 w-4" />
                Go to Home
              </button>

              <button
                onClick={() => {
                  localStorage.clear()
                  window.location.reload()
                }}
                className="flex items-center gap-2 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 text-red-400 rounded-lg transition-colors"
              >
                <AlertTriangle className="h-4 w-4" />
                Clear Data & Reload
              </button>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
