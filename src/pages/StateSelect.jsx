import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Button from '../components/Button'

export default function StateSelect() {
  const { states, track } = useApp()
  const [value, setValue] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!value) return
    track('state_selected', { state_code: value })
    navigate(`/state/${value}`)
  }

  return (
    <section aria-labelledby="select-heading">
      <Link to="/" className="back-link" aria-label="Back to home">← Back</Link>
      <h1 id="select-heading" className="page-title">Select your state</h1>
      <p className="page-subtitle">
        We’ll show you official links to check your registration and register or update.
      </p>
      <form onSubmit={handleSubmit}>
        <div className="select-wrap">
          <label htmlFor="state-select">State</label>
          <select
            id="state-select"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            required
            aria-required="true"
          >
            <option value="">Choose a state…</option>
            {states.map((s) => (
              <option key={s.state_code} value={s.state_code}>
                {s.display_name}
              </option>
            ))}
          </select>
        </div>
        <Button type="submit" variant="primary" className="btn-block" disabled={!value}>
          Continue
        </Button>
      </form>
    </section>
  )
}
