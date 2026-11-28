# Logi Restaurant Global — Responsive React Landing Page

A component-based React 18 + Vite landing page built to the supplied desktop/mobile reference and approved content spec. Images are converted to WebP for lighter delivery; SVG brand marks and feature icons remain crisp.

## Requirements
- Node.js 18 or newer and npm
- Python 3.9+ for the optional local request receiver

## Frontend setup
```bash
npm install
cp .env.example .env
npm run dev
```
Vite serves the app at `http://127.0.0.1:5173`.

## Local reservation request receiver
In a second terminal:
```bash
python api/server.py
```
Health check: `http://127.0.0.1:8767/health`.
The form posts JSON to `VITE_REGISTRATION_API_URL` (default local endpoint `/api/register`). The API stores request records in `api/requests.sqlite3`; this is a request inbox only, not a live booking engine. Never commit the database or real customer data. The supplied API CORS configuration allows the starter's Vite localhost origin; configure allowed origins appropriately before hosting the frontend elsewhere.

## Production build
```bash
npm run build
npm run preview
```
Deploy the generated `dist/` folder to a static hosting provider. For a deployed form, configure a secure HTTPS backend and set `VITE_REGISTRATION_API_URL` to that backend. A browser-hosted production page cannot reach the local `127.0.0.1` API on a reviewer's computer.

## Component structure
- `src/App.jsx` — semantic page composition and skip link
- `src/components/Header.jsx` — responsive, keyboard-operable mobile navigation
- `Hero.jsx` — hero copy, imagery and navigation calls to action
- `About.jsx` — reusable benefit cards and decorative SVGs
- `MenuPreview.jsx` — three menu cards with descriptive alt text
- `RegistrationForm.jsx` — controlled form, client validation, request status
- `Footer.jsx` — brand, hours and footer navigation
- Each component has a colocated CSS Module; `src/styles/tokens.css` contains palette/layout tokens and `global.css` provides base/accessibility styles.

## Form behavior
Name 2–80 characters, email syntax, integer party size 1–12 and explicit consent are checked before POST. Success/error feedback is announced via a live status region. A successful response means the request was received; it does not guarantee a reservation.

## Accessibility and performance
Landmarks, heading hierarchy, skip link, visible focus, labelled controls, expanded state on the mobile menu, image dimensions, high-priority hero image and lazy-loaded menu imagery are included. CSS is fluid between mobile and desktop widths; the main grids collapse to a single column at 767px.

## QA record
See `QA_TEST_CASES.csv` and `BROWSER_TEST_LOG.csv`. Results are marked only for checks performed in this delivery environment; manual browser and staging verification remain outstanding where indicated.
