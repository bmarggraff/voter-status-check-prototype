import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Button from '../components/Button'
import Card from '../components/Card'

const STORAGE_KEY = 'vsc_reminder_email'

export default function ReminderOptIn() {
  const { track } = useApp()
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [verified, setVerified] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    try {
      localStorage.setItem(STORAGE_KEY, email.trim())
    } catch (_) {}
    track('reminder_opt_in', { channel: 'email' })
    setSubmitted(true)
  }

  const handleVerify = (e) => {
    e.preventDefault()
    setVerified(true)
  }

  const handleUnsubscribe = () => {
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch (_) {}
    setSubmitted(false)
    setVerified(false)
    setEmail('')
  }

  const storedEmail = (() => {
    try {
      return localStorage.getItem(STORAGE_KEY) || ''
    } catch {
      return ''
    }
  })()

  if (verified) {
    return (
      <section aria-labelledby="reminders-heading">
        <h1 id="reminders-heading" className="page-title">You’re all set</h1>
        <p className="page-subtitle">
          We’ll send you election-window reminders so you can verify your registration in time. In this prototype, no email is actually sent — the reminder flow is simulated.
        </p>
        <Card>
          <p className="success-msg">
            Reminders would ramp up as elections approach: monthly → biweekly → weekly → more often in the final weeks, with deadline-aware nudges.
          </p>
          <button type="button" className="btn btn-secondary" onClick={handleUnsubscribe}>
            Unsubscribe (remove saved email)
          </button>
        </Card>
        <Link to="/" className="btn btn-ghost">Back to home</Link>
      </section>
    )
  }

  if (submitted) {
    return (
      <section aria-labelledby="reminders-heading">
        <h1 id="reminders-heading" className="page-title">Check your email</h1>
        <p className="page-subtitle">
          We sent a verification link to <strong>{email}</strong>. In this browser-only prototype, no email is actually sent.
        </p>
        <Card>
          <p className="card-desc">
            To simulate verification, click below. In production, you’d click the link in the email.
          </p>
          <Button variant="primary" className="btn-block" onClick={handleVerify}>
            I verified my email (simulate)
          </Button>
          <button type="button" className="btn btn-ghost btn-block" style={{ marginTop: 12 }} onClick={() => setSubmitted(false)}>
            Use a different email
          </button>
        </Card>
      </section>
    )
  }

  return (
    <section aria-labelledby="reminders-heading">
      <Link to="/" className="back-link">← Back to home</Link>
      <h1 id="reminders-heading" className="page-title">Election reminders</h1>
      <p className="page-subtitle">
        Get reminders to check your registration before elections. No account required — just your email. We’ll send more frequent reminders as election deadlines get closer.
      </p>

      <Card>
        <p className="card-desc">
          Reminder cadence: monthly when no major election is near; biweekly 60–90 days out; weekly 30–60 days out; more often in the final weeks, with deadline-aware nudges.
        </p>
      </Card>

      <form onSubmit={handleSubmit}>
        <div className="select-wrap">
          <label htmlFor="reminder-email">Email</label>
          <input
            id="reminder-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
            autoComplete="email"
            className="input-text"
          />
        </div>
        <Button type="submit" variant="primary" className="btn-block" disabled={!email.trim()}>
          Subscribe
        </Button>
      </form>

      {storedEmail ? (
        <p className="text-muted small" style={{ marginTop: 16 }}>
          You have a reminder subscription for <strong>{storedEmail}</strong>. <button type="button" className="link-style" onClick={handleUnsubscribe}>Unsubscribe</button>.
        </p>
      ) : null}
    </section>
  )
}
