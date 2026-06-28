"use client"

import { Component } from "react"

export class ErrorBoundary extends Component<
  { children: React.ReactNode; fallback?: React.ReactNode },
  { hasError: boolean; error: Error | null }
> {
  constructor(props: { children: React.ReactNode; fallback?: React.ReactNode }) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, info: any) {
    console.error("ErrorBoundary caught:", error, info)
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback
      return (
        <div className="flex items-center justify-center h-full w-full bg-bg-primary">
          <div className="text-center max-w-md p-8">
            <p className="text-xs text-text-muted mb-2">GRAPH ERROR</p>
            <p className="text-sm text-text-secondary mb-4">{this.state.error?.message || "Unknown error"}</p>
            <button
              onClick={() => this.setState({ hasError: false, error: null })}
              className="text-xs uppercase tracking-widest px-3 py-1.5 border border-border text-text-muted hover:text-text-primary"
            >
              Retry
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}