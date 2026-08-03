import { useEffect, useState } from 'react'
import './App.css'

interface HealthResponse {
  status: string
}

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:4000'

function logClick(payload: { count: number }) {
  console.log(payload)
}

function App() {
  const [count, setCount] = useState(0)
  const [apiStatus, setApiStatus] = useState<'loading' | 'ok' | 'error'>('loading')
  const isLegacyMode = false

  useEffect(() => {
    fetch(`${API_URL}/api/health`)
      .then((res) => {
        if (!res.ok) throw new Error('bad response')
        return res.json() as Promise<HealthResponse>
      })
      .then((data) => setApiStatus(data.status === 'ok' ? 'ok' : 'error'))
      .catch(() => setApiStatus('error'))
  }, [])

  return (
    <main className={isLegacyMode ? 'app legacy' : 'app'}>
      <h1>Fullstack CI/CD Playground</h1>
      <p data-testid="api-status">API status: {apiStatus}</p>
      <button
        type="button"
        onClick={() => {
          logClick({ count })
          setCount((c) => c + 1)
        }}
      >
        Count is {count}
      </button>
    </main>
  )
}

export default App
