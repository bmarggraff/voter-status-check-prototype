import React, { useState } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Card from '../components/Card'

export default function Remediation() {
  const { stateCode } = useParams()
  const { states, track } = useApp()
  const [markedDone, setMarkedDone] = useState(false)

  const state = states.find((s) => s.state_code === stateCode)
  if (!state) return <Navigate to="/select" replace />

  const handleMarkDone = () => {
    setMarkedDone(true)
    track('remediation_marked_done', { state_code: stateCode })
  }

  return (
    <section aria-labelledby="remediation-heading">
      <Link to={`/state/${stateCode}`} className="back-link">← Back to {state.display_name}</Link>
      <h1 id="remediation-heading" className="page-title">Fix your registration</h1>
      <p className="page-subtitle">
        Follow these steps to register or update your registration in {state.display_name}. All links are official.
      </p>

      {state.online_registration_available ? (
        <Card>
          <h2 className="card-heading">Register or update online</h2>
          <p className="card-desc">
            {state.display_name} offers online registration. You may need your driver’s license or state ID and Social Security number handy.
          </p>
          <a
            href={state.register_update_url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-block"
          >
            Register / update online (Vote.gov)
          </a>
        </Card>
      ) : null}

      <Card>
        <h2 className="card-heading">By mail</h2>
        <p className="card-desc">
          Use the official form and mail it to your local election office. Sign and date it; some states require a copy of ID.
        </p>
        <ul className="links-list">
          <li>
            <a href={state.mail_form_url} target="_blank" rel="noopener noreferrer">
              State registration form / Vote.gov
            </a>
          </li>
          <li>
            <a href="https://www.eac.gov/voters/national-mail-voter-registration-form" target="_blank" rel="noopener noreferrer">
              National Mail Voter Registration Form (fallback)
            </a>
          </li>
        </ul>
      </Card>

      <Card>
        <h2 className="card-heading">Find where to mail or go in person</h2>
        <p className="card-desc">
          Look up your local election office for the correct address and in-person options.
        </p>
        <a
          href={state.election_office_directory_url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-secondary btn-block"
        >
          USA.gov election office directory
        </a>
      </Card>

      <Card>
        <h2 className="card-heading">Deadlines</h2>
        <p className="card-desc">
          Registration deadlines vary by state and election. Check your state’s page so you don’t miss the cutoff.
        </p>
        <a
          href={state.deadlines_source_url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ghost btn-block"
        >
          View deadlines (Vote.gov)
        </a>
      </Card>

      <Card>
        <h2 className="card-heading">Done?</h2>
        <p className="card-desc">
          When you’ve submitted your registration or update, mark it here so we can remind you to verify again before the election.
        </p>
        {markedDone ? (
          <p className="success-msg">Thanks. We’ll remind you to verify your status before the next election.</p>
        ) : (
          <button type="button" className="btn btn-primary btn-block" onClick={handleMarkDone}>
            I’ve submitted my registration / update
          </button>
        )}
      </Card>

      <p className="text-muted small" style={{ marginTop: 24 }}>
        Need a reminder to re-check your status before the next election? <Link to="/reminders">Sign up for reminders</Link>.
      </p>
    </section>
  )
}
