import React, { createContext, useContext, useState, useCallback, useEffect } from 'react'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [states, setStates] = useState([])
  const [largeText, setLargeText] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('vsc_large_text') ?? 'false')
    } catch {
      return false
    }
  })
  const [highContrast, setHighContrast] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('vsc_high_contrast') ?? 'false')
    } catch {
      return false
    }
  })
  const [events, setEvents] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('vsc_events') ?? '[]')
    } catch {
      return []
    }
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-large-text', largeText ? 'true' : 'false')
    try {
      localStorage.setItem('vsc_large_text', JSON.stringify(largeText))
    } catch (_) {}
  }, [largeText])

  useEffect(() => {
    document.documentElement.setAttribute('data-contrast', highContrast ? 'high' : 'normal')
    try {
      localStorage.setItem('vsc_high_contrast', JSON.stringify(highContrast))
    } catch (_) {}
  }, [highContrast])

  useEffect(() => {
    try {
      localStorage.setItem('vsc_events', JSON.stringify(events.slice(-500)))
    } catch (_) {}
  }, [events])

  const track = useCallback((name, payload = {}) => {
    setEvents(prev => [...prev, { name, payload, t: Date.now() }])
  }, [])

  const loadStates = useCallback(async () => {
    try {
      const res = await fetch('./states.json')
      const data = await res.json()
      setStates(data)
      return data
    } catch (e) {
      console.error('Failed to load states', e)
      setStates([])
      return []
    }
  }, [])

  return (
    <AppContext.Provider
      value={{
        states,
        loadStates,
        largeText,
        setLargeText,
        highContrast,
        setHighContrast,
        track,
        events,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
