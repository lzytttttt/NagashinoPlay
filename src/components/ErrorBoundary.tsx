import { Component, type ReactNode, type ErrorInfo } from 'react'

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
}

/** 全局错误边界：捕获渲染错误，防止白屏 */
export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, error: null }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[ErrorBoundary]', error, info.componentStack)
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? (
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          minHeight: '100vh', background: 'var(--paper, #ece2cf)',
          fontFamily: 'var(--serif, Georgia, serif)', color: 'var(--ink-deep, #14110d)',
          padding: '2rem', textAlign: 'center'
        }}>
          <div>
            <h1 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>描画エラー</h1>
            <p style={{ color: 'var(--ink-mid, #3d3830)', marginBottom: '1.5rem' }}>
              申し訳ございません。描画中にエラーが発生しました。
            </p>
            <button
              onClick={() => this.setState({ hasError: false, error: null })}
              style={{
                padding: '0.5rem 1.5rem', border: '2px solid var(--ink-deep, #14110d)',
                background: 'transparent', cursor: 'pointer', fontFamily: 'inherit',
                fontSize: '1rem'
              }}
            >
              再試行
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}
