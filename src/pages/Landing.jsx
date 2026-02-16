import React from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/Button'
import { useApp } from '../context/AppContext'

export default function Landing() {
  const { track } = useApp()

  return (
    <section className="landing" aria-labelledby="landing-heading">
      <h1 id="landing-heading" className="page-title">
        Check your voter registration status and fix issues fast.
      </h1>
      <p className="page-subtitle">
        Nonpartisan civic utility. No account required. Uses official state and federal resources.
      </p>
      <Link
        to="/select"
        className="btn btn-primary btn-lg btn-block"
        onClick={() => track('state_selected', { from: 'landing_cta' })}
      >
        Choose your state
      </Link>
      <p className="landing-secondary">
        <Link to="/reminders">Get election reminders</Link> · <Link to="/partners">Partners &amp; QR kit</Link>
      </p>
    </section>
  )
}
