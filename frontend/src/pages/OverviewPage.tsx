import { useEffect, useState } from 'react'
import { api, type HealthResponse } from '../api/client'

export function OverviewPage() {
  const [health, setHealth] = useState<HealthResponse | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    api
      .health()
      .then(setHealth)
      .catch((err: Error) => setError(err.message))
  }, [])

  return (
    <section className="page">
      <header className="page-header">
        <h1>Overview</h1>
        <p>Platform foundation status for scanning, test management, and execution.</p>
      </header>

      <div className="panel-grid">
        <article className="panel">
          <h2>API Health</h2>
          {error && <p className="error">API unreachable: {error}</p>}
          {!error && !health && <p className="muted">Checking…</p>}
          {health && (
            <dl className="meta">
              <div>
                <dt>Status</dt>
                <dd className="ok">{health.status}</dd>
              </div>
              <div>
                <dt>Service</dt>
                <dd>{health.service}</dd>
              </div>
              <div>
                <dt>Version</dt>
                <dd>{health.version}</dd>
              </div>
            </dl>
          )}
        </article>

        <article className="panel">
          <h2>P0 Foundation</h2>
          <ul className="checklist">
            <li>React dashboard shell</li>
            <li>FastAPI + PostgreSQL models</li>
            <li>Playwright browser adapter</li>
            <li>CLI entrypoint (`utp`)</li>
          </ul>
        </article>
      </div>
    </section>
  )
}
