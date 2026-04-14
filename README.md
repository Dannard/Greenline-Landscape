# Greenline Landscapes

A modern, booking-first landscaping website built with Next.js. The project focuses on fast appointment capture, visual trust-building through before/after work, and a clean service discovery flow.

## Highlights
- Quick booking widget with live slot availability
- Before/after gallery with pointer-driven comparison interaction
- Responsive marketing pages for services, service areas, about, and contact
- Calendar-backed scheduling flow with server-side event creation

## Tech Stack
- Next.js (App Router) + TypeScript
- Tailwind CSS
- Google Calendar API (availability + event creation)
- PocketBase (request persistence)

## Project Structure
- `app/` route pages and API routes
- `components/` reusable UI and booking components
- `data/` content models for services, projects, and FAQs
- `lib/` integrations and utility modules
- `public/` static image assets

## Local Development
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create local environment file:
   ```bash
   cp .env.example .env.local
   ```
3. Start PocketBase:
   ```bash
   pocketbase serve --http=127.0.0.1:8090
   ```
4. Start the app:
   ```bash
   npm run dev
   ```

## Required Environment Variables
- `GOOGLE_CALENDAR_ID`
- `GOOGLE_CLIENT_EMAIL`
- `GOOGLE_PRIVATE_KEY`
- `POCKETBASE_URL`
- `POCKETBASE_ADMIN_EMAIL`
- `POCKETBASE_ADMIN_PASSWORD`

See `.env.example` for template values.

## API Routes
- `GET /api/availability` returns available booking slots
- `POST /api/booking` creates a booking event and stores the request record

## Scripts
- `npm run dev` start development server
- `npm run lint` run ESLint
- `npm run typecheck` run TypeScript checks
- `npm run build` create production build
