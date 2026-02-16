import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import QRCode from 'qrcode'
import Card from '../components/Card'

function getCanonicalUrl() {
  if (typeof window === 'undefined') return 'https://yoursite.com'
  const origin = window.location.origin
  const path = window.location.pathname.replace(/\/partners\/?$/, '') || '/'
  return origin + (path === '/' ? '' : path)
}

export default function Partners() {
  const [qrDataUrl, setQrDataUrl] = useState('')
  const canonicalUrl = getCanonicalUrl()

  useEffect(() => {
    const url = canonicalUrl.endsWith('/') ? canonicalUrl : canonicalUrl + '/'
    QRCode.toDataURL(url, { width: 280, margin: 2 }).then(setQrDataUrl).catch(() => {})
  }, [canonicalUrl])

  const embedSnippet = `<iframe src="${canonicalUrl}" title="Voter Status Check" width="100%" height="400" style="border:0; max-width: 560px;"></iframe>`

  return (
    <section aria-labelledby="partners-heading">
      <Link to="/" className="back-link">← Back to home</Link>
      <h1 id="partners-heading" className="page-title">Partner kit</h1>
      <p className="page-subtitle">
        Use these assets to promote voter registration checks at your venue, campus, or event.
      </p>

      <Card>
        <h2 className="card-heading">QR code</h2>
        <p className="card-desc">
          This QR code points to this app. Anyone who scans it can check their registration in under a minute.
        </p>
        <div className="qr-wrap">
          {qrDataUrl ? (
            <img src={qrDataUrl} alt="QR code for Voter Status Check" width={280} height={280} />
          ) : (
            <span aria-live="polite">Generating QR code…</span>
          )}
        </div>
        <p className="small text-muted">
          Link: <a href={canonicalUrl}>{canonicalUrl}</a>
        </p>
      </Card>

      <Card>
        <h2 className="card-heading">Embed widget</h2>
        <p className="card-desc">
          Add this iframe to your website so visitors can check their status without leaving your site.
        </p>
        <pre className="embed-snippet" aria-label="Embed code">
          <code>{embedSnippet}</code>
        </pre>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => navigator.clipboard?.writeText(embedSnippet)}
        >
          Copy embed code
        </button>
      </Card>

      <Card>
        <h2 className="card-heading">Best practices</h2>
        <ul className="best-practices">
          <li>Place QR posters where people wait: libraries, transit stops, campus bulletin boards, DMVs.</li>
          <li>Use UTM parameters to track scans: <code>?utm_source=library&utm_medium=poster</code>.</li>
          <li>Pair the QR with one short line: “Check your voter registration in 60 seconds.”</li>
          <li>In this prototype, analytics are stored locally in the browser only.</li>
        </ul>
      </Card>
    </section>
  )
}
