import React from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Card from '../components/Card'

export default function StateAction() {
  const { stateCode } = useParams()
  const { states, track } = useApp()
  const state = states.find((s) => s.state_code === stateCode)

  if (!state) {
    return <Navigate to="/select" replace />
  }

  const handleStatusClick = () => {
    track('status_check_clicked', { state_code: stateCode })
  }

  const handleRegisterClick = () => {
    track('remediation_started', { state_code: stateCode, type: 'register_update' })
  }

  return (
    <section aria-labelledby="state-action-heading">
      <Link to="/select" className="back-link">← Change state</Link>
      <h1 id="state-action-heading" className="page-title">{state.display_name}</h1>
      <p className="page-subtitle">
        Use the links below to check your registration or register/update. All links go to official state or federal sites.
      </p>

      <Card>
        <h2 className="card-heading">Check registration status</h2>
        <p className="card-desc">
          Open your state’s official lookup tool to see if you’re registered and active.
        </p>
        <a
          href={state.status_check_url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary btn-block"
          onClick={handleStatusClick}
        >
          Check status (opens official site)
        </a>
        <p className="card-after">
          After you check, we’ll ask whether you were able to confirm — so we can help if something’s wrong.
        </p>
        <Link
          to={`/state/${stateCode}/report`}
          className="btn btn-secondary btn-block"
          style={{ marginTop: 12 }}
        >
          I checked — tell us the result
        </Link>
      </Card>

      <Card>
        <h2 className="card-heading">Register or update</h2>
        <p className="card-desc">
          Register to vote or update your address/name. Deadlines and requirements vary by state.
        </p>
        <a
          href={state.register_update_url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-secondary btn-block"
          onClick={handleRegisterClick}
        >
          Register / update (Vote.gov)
        </a>
      </Card>

      <Card>
        <h2 className="card-heading">Deadlines &amp; what you’ll need</h2>
        <p className="card-desc">
          See your state’s registration deadlines and ID requirements.
        </p>
        <a
          href={state.deadlines_source_url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ghost btn-block"
        >
          View deadlines
        </a>
      </Card>

      <Card>
        <h2 className="card-heading">Find your election office</h2>
        <a
          href={state.election_office_directory_url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ghost btn-block"
        >
          USA.gov election office directory
        </a>
      </Card>
    </section>
  )
}
