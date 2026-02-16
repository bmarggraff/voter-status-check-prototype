import React from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function Layout({ children }) {
  const { largeText, setLargeText, highContrast, setHighContrast } = useApp()

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <header className="header">
        <div className="header-inner">
          <Link to="/" className="logo" aria-label="Voter Status Check home">
            <span className="logo-icon" aria-hidden>◇</span>
            <span>Voter Status Check</span>
          </Link>
          <nav className="nav" aria-label="Accessibility and main">
            <div className="a11y-toggles" role="group" aria-label="Accessibility options">
              <button
                type="button"
                className="a11y-btn"
                onClick={() => setLargeText(!largeText)}
                aria-pressed={largeText}
                title="Toggle large text"
              >
                A<span className="small">a</span>
              </button>
              <button
                type="button"
                className="a11y-btn"
                onClick={() => setHighContrast(!highContrast)}
                aria-pressed={highContrast}
                title="Toggle high contrast"
              >
                ◐
              </button>
            </div>
            <Link to="/partners" className="nav-link">Partners</Link>
            <Link to="/dashboard" className="nav-link">Stats</Link>
            <Link to="/privacy" className="nav-link">Privacy</Link>
          </nav>
        </div>
      </header>
      <main id="main" className="main">
        {children}
      </main>
      <footer className="footer">
        <div className="footer-inner">
          <p className="footer-disclaimer">
            Informational tool. Official status and eligibility are determined by your state election office.
          </p>
          <nav className="footer-nav">
            <Link to="/privacy">Privacy</Link>
            <Link to="/partners">Partner kit</Link>
            <a href="https://vote.gov" target="_blank" rel="noopener noreferrer">Vote.gov</a>
            <a href="https://www.nass.org/can-I-vote" target="_blank" rel="noopener noreferrer">NASS Can I Vote</a>
          </nav>
        </div>
      </footer>
    </>
  )
}
