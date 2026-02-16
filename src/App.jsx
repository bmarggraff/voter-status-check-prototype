import React, { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import { useApp } from './context/AppContext'
import Layout from './components/Layout'
import Landing from './pages/Landing'
import StateSelect from './pages/StateSelect'
import StateAction from './pages/StateAction'
import StatusReport from './pages/StatusReport'
import Remediation from './pages/Remediation'
import ReminderOptIn from './pages/ReminderOptIn'
import Partners from './pages/Partners'
import Privacy from './pages/Privacy'
import Dashboard from './pages/Dashboard'

function App() {
  const { loadStates, track } = useApp()

  useEffect(() => {
    loadStates()
  }, [loadStates])

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.toString()) {
      track('qr_scan', { params: Object.fromEntries(params) })
    }
  }, [track])

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/select" element={<StateSelect />} />
        <Route path="/state/:stateCode" element={<StateAction />} />
        <Route path="/state/:stateCode/report" element={<StatusReport />} />
        <Route path="/state/:stateCode/remediation" element={<Remediation />} />
        <Route path="/reminders" element={<ReminderOptIn />} />
        <Route path="/partners" element={<Partners />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Layout>
  )
}

export default App
