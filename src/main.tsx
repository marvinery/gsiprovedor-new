import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

// Se alguma coisa quebrar em runtime, mostra uma mensagem em vez de deixar a tela em branco
class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: unknown) {
    console.error('Erro ao renderizar o site:', error)
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-navy px-6 text-center text-white">
        <img src="./logo.png" alt="GSI" width={480} height={145} decoding="async" className="h-12 w-auto" />
        <p className="text-lg font-bold">Não foi possível carregar a página.</p>
        <button
          onClick={() => window.location.reload()}
          className="rounded-md bg-brand px-6 py-2.5 text-sm font-bold uppercase tracking-wide hover:bg-brand-dark"
        >
          Recarregar
        </button>
      </div>
    )
  }
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
)
