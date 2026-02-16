# Voter Status Check

A QR-first, mobile web (PWA) prototype that lets eligible U.S. voters quickly select their state, check voter registration status via official state systems, and fix problems via state-specific remediation steps. Nonpartisan civic utility; no account required for basic use.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). To test the production build:

```bash
npm run build
npx serve dist
```

Then open the URL shown (e.g. http://localhost:3000). **Use a local web server** so that `states.json` and routing work correctly; opening `dist/index.html` directly (file://) may block loading data in some browsers.

## What’s in this prototype

- **Landing** — One sentence purpose, primary CTA to choose state.
- **State selection** — Dropdown for all 50 states + DC; links to official status-check and register/update URLs (Vote.gov, NASS Can I Vote, state-specific where available).
- **State action page** — Per state: “Check status,” “Register/update,” “Deadlines,” “Election office directory.”
- **Status self-report** — After checking: “Were you able to confirm you’re registered?” → Yes / No / Unsure / Tool not working. No/Unsure routes to remediation.
- **Remediation** — Online (when available), mail form, election office directory, deadlines; “I’ve submitted” capture.
- **Reminders** — Email opt-in (mock: stored in `localStorage`; no server, so no real email sent). Simulated verification and unsubscribe.
- **Partner kit** — Downloadable QR (generated client-side), embed widget snippet, best practices.
- **Privacy** — Plain-English summary.
- **Accessibility** — Large text and high-contrast toggles, skip link, semantic HTML, keyboard-friendly.

All state links point to official sources (Vote.gov, NASS, USA.gov, state election sites). No backend or third-party APIs; everything runs in the browser so anyone with the files can serve it locally.

## Tech

- **Vite + React** — Static build, fast load.
- **React Router** — Client-side routes.
- **State data** — `public/states.json` (one entry per state with official URLs).
- **PWA** — `manifest.json`, theme-color; optional service worker can be added later.

## File layout

- `src/pages/` — Landing, StateSelect, StateAction, StatusReport, Remediation, ReminderOptIn, Partners, Privacy.
- `src/context/AppContext.jsx` — State list, a11y toggles, client-side event tracking (stored in `localStorage`).
- `public/states.json` — State config (status_check_url, register_update_url, etc.).
- `public/manifest.json` — PWA manifest.

## License

Use and adapt as needed for your civic project.
