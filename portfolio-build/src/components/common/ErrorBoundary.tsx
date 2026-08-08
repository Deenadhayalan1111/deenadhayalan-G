import React, { Component, ErrorInfo, ReactNode } from 'react'

interface Props {
  children?: ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo)
  }

  private handleReload = () => {
    window.location.reload()
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div 
          className="fixed inset-0 flex items-center justify-center p-6 z-[9999]"
          style={{
            background: 'radial-gradient(circle at center, #1a080a 0%, #060101 100%)',
            color: 'white',
            fontFamily: 'system-ui, -apple-system, sans-serif'
          }}
        >
          <div 
            className="w-full max-w-md p-8 rounded-2xl text-center"
            style={{
              background: 'rgba(255, 51, 34, 0.03)',
              border: '1px solid rgba(255, 51, 34, 0.15)',
              backdropFilter: 'blur(20px)',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5), 0 0 40px rgba(255, 51, 34, 0.05)'
            }}
          >
            <div 
              className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
              style={{
                background: 'rgba(255, 51, 34, 0.08)',
                border: '1px solid rgba(255, 51, 34, 0.2)'
              }}
            >
              <span className="text-2xl" aria-hidden="true">⚠️</span>
            </div>
            
            <h1 className="text-xl font-bold mb-2" style={{ color: 'rgba(255, 255, 255, 0.95)' }}>
              Something went wrong
            </h1>
            
            <p className="text-sm mb-6" style={{ color: 'rgba(255, 255, 255, 0.6)', lineHeight: 1.6 }}>
              An unexpected error occurred. Please reload the page to restart the cinematic experience.
            </p>
            
            <button
              onClick={this.handleReload}
              className="w-full py-3 rounded-xl font-semibold text-sm transition-all cursor-pointer"
              style={{
                background: 'linear-gradient(135deg, #ff3322, #ff6633)',
                color: 'white',
                border: 'none',
                boxShadow: '0 4px 20px rgba(255, 51, 34, 0.2)'
              }}
            >
              Reload Experience
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
