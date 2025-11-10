# Booking — Intelligent Scheduling Studio

Booking is a full-stack platform that merges traditional scheduling with AI superpowers. It delivers natural-language booking, time-slot optimization, contextual reminders, and invite management—all aligned with the PRD and flowchart included in `docs/`.

## Core Capabilities

- **Dual creation modes**: structured form or natural language parsed by Gemini.
- **AI insights**: availability suggestions, contextual reminder copy, confidence scoring.
- **Collaborator workflow**: invite tracking, responses, and automated notifications.
- **Dashboard & calendar**: monthly/weekly/day snapshots with upcoming timeline.
- **Settings & preferences**: profile, timezone, notification cadence, AI toggles.
- **Reminder engine**: cron-driven background job that dispatches multi-channel reminders.

## Tech Stack

| Layer      | Technologies                                                                 |
|------------|------------------------------------------------------------------------------|
| Frontend   | React 18, TypeScript, Tailwind, Radix UI, TanStack Query, Wouter             |
| Backend    | Node.js 18, Express, Supabase (Auth + Postgres), Google Gemini API, Resend   |
| Tooling    | Vite, TypeScript strict, ESLint/Prettier, node-cron                          |

## Getting Started

```bash
# Install dependencies
npm install

# Start backend + frontend (concurrently through Vite/Express)
npm run dev

# Type-check
npm run check
```

### Environment Variables

Create a `.env` for the backend (`server/` expects these to be loaded by dotenv):

```env
PORT=5000
API_VERSION=v1
CORS_ORIGIN=http://localhost:5173

SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=anon-key
SUPABASE_SERVICE_ROLE_KEY=service-role-key

GEMINI_API_KEY=your-gemini-key
RESEND_API_KEY=your-resend-key
EMAIL_FROM=studio@booking.app
```

Frontend expects:

```env
VITE_API_URL=http://localhost:5000/api/v1
```

Refer to `database/schema.sql` to provision the Supabase/Postgres schema (run directly in Supabase SQL editor or migrate with your preferred tooling).

## Key Scripts

- `npm run dev` – boots Express + Vite in development.
- `npm run build` – bundles frontend and backend for production.
- `npm start` – serves the built backend.
- `npm run check` – TypeScript project verification.

## Project Structure

```
├── client/            # React application (app shell, pages, UI components)
├── server/            # Express API (routes, services, jobs, config)
├── shared/            # Cross-shared types between frontend/back
├── docs/              # Flowchart + PRD in English
└── database/schema.sql# Supabase-compatible schema + policies
```

## License

MIT
