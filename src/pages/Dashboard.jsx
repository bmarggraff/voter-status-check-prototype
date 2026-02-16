import React from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Card from '../components/Card'

export default function Dashboard() {
  const { events } = useApp()

  const counts = events.reduce((acc, e) => {
    acc[e.name] = (acc[e.name] || 0) + 1
    return acc
  }, {})

  const ordered = [
    'qr_scan',
    'state_selected',
    'status_check_clicked',
    'status_self_reported',
    'remediation_started',
    'remediation_marked_done',
    'reminder_opt_in',
  ].map((name) => ({ name, count: counts[name] || 0 }))

  return (
    <section aria-labelledby="dashboard-heading">
      <Link to="/" className="back-link">← Back to home</Link>
      <h1 id="dashboard-heading" className="page-title">Analytics (local)</h1>
      <p className="page-subtitle">
        In this prototype, events are stored in your browser only. No data is sent to a server.
      </p>
      <Card>
        <h2 className="card-heading">Event counts</h2>
        <ul className="dashboard-list">
          {ordered.map(({ name, count }) => (
            <li key={name}>
              <span className="dashboard-label">{name}</span>
              <span className="dashboard-value">{count}</span>
            </li>
          ))}
        </ul>
      </Card>
      <Card>
        <h2 className="card-heading">Recent events</h2>
        <p className="card-desc">Last 20 events (newest first).</p>
        <ol className="dashboard-recent" reversed>
          {events.slice(-20).reverse().map((e, i) => (
            <li key={i}>
              <strong>{e.name}</strong>
              {Object.keys(e.payload || {}).length ? ` — ${JSON.stringify(e.payload)}` : ''}
            </li>
          ))}
        </ol>
      </Card>
    </section>
  )
}
