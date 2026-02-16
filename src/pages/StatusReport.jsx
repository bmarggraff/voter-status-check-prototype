import React, { useState } from 'react'
import { Link, useParams, useNavigate, Navigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Card from '../components/Card'
import Button from '../components/Button'

const OUTCOMES = [
  { value: 'yes', label: 'Yes — I’m registered and active' },
  { value: 'no', label: 'No — I’m not registered or not active' },
  { value: 'unsure', label: 'Unsure' },
  { value: 'tool_not_working', label: 'Tool not working' },
]

export default function StatusReport() {
  const { stateCode } = useParams()
  const navigate = useNavigate()
  const { states, track } = useApp()
  const [outcome, setOutcome] = useState('')

  const state = states.find((s) => s.state_code === stateCode)
  if (!state) return <Navigate to="/select" replace />

  const needsRemediation = outcome === 'no' || outcome === 'unsure' || outcome === 'tool_not_working'

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!outcome) return
    track('status_self_reported', { state_code: stateCode, outcome })
    if (needsRemediation) {
      track('remediation_started', { state_code: stateCode, trigger: 'status_report' })
      navigate(`/state/${stateCode}/remediation`)
    } else {
      navigate(`/state/${stateCode}`, { state: { fromReport: true } })
    }
  }

  return (
    <section aria-labelledby="report-heading">
      <Link to={`/state/${stateCode}`} className="back-link">← Back to {state.display_name}</Link>
      <h1 id="report-heading" className="page-title">What was the result?</h1>
      <p className="page-subtitle">
        Were you able to confirm you are registered and active?
      </p>

      <form onSubmit={handleSubmit}>
        <fieldset className="radio-group">
          <legend className="sr-only">Registration status result</legend>
          {OUTCOMES.map((opt) => (
            <div key={opt.value} className="radio-option">
              <input
                type="radio"
                name="outcome"
                id={`outcome-${opt.value}`}
                value={opt.value}
                checked={outcome === opt.value}
                onChange={() => setOutcome(opt.value)}
                aria-describedby={opt.value === 'tool_not_working' ? 'tool-help' : undefined}
              />
              <label htmlFor={`outcome-${opt.value}`}>{opt.label}</label>
            </div>
          ))}
        </fieldset>
        <p id="tool-help" className="text-muted small">
          If the official tool didn’t load or didn’t work, choose “Tool not working” and we’ll show you other ways to register or fix your status.
        </p>
        <Button type="submit" variant="primary" className="btn-block" disabled={!outcome}>
          Continue
        </Button>
      </form>
    </section>
  )
}
