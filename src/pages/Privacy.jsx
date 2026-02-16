import React from 'react'
import { Link } from 'react-router-dom'
import Card from '../components/Card'

export default function Privacy() {
  return (
    <section aria-labelledby="privacy-heading">
      <Link to="/" className="back-link">← Back to home</Link>
      <h1 id="privacy-heading" className="page-title">Privacy</h1>
      <p className="page-subtitle">
        Plain-English summary of how this tool handles your information.
      </p>

      <Card>
        <h2 className="card-heading">Anonymous by default</h2>
        <p>
          You can check your registration and use official links without giving us any personal information. We don’t require an account.
        </p>
      </Card>

      <Card>
        <h2 className="card-heading">What we store (this prototype)</h2>
        <p>
          In this browser-only prototype, data stays on your device: your choice of state, reminder email if you opt in, and local analytics events (e.g. “state selected”) so the app can function. Nothing is sent to a server.
        </p>
      </Card>

      <Card>
        <h2 className="card-heading">Reminder opt-in</h2>
        <p>
          If you sign up for reminders, we would store only what’s needed to send them (e.g. email) with your consent. You can unsubscribe at any time. In v1 we would not store full address, DOB, or ID numbers.
        </p>
      </Card>

      <Card>
        <h2 className="card-heading">Official tools</h2>
        <p>
          When you click through to check status or register, you’re on your state’s or Vote.gov’s site. Their privacy policies apply there. We don’t see what you enter on those sites.
        </p>
      </Card>

      <Card>
        <h2 className="card-heading">Disclaimer</h2>
        <p>
          This is an informational tool. Official registration status and eligibility are determined by your state election office. We encourage checking ahead of deadlines.
        </p>
      </Card>
    </section>
  )
}
