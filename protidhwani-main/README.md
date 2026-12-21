# Protidhwani — Citizen Civic Network

**குடிமக்கள் குரல் · Citizens connected, communities safer**

Protidhwani is a bilingual civic community application for Tamil Nadu. It combines community reporting, safety information, public notices, fact verification, emergency tools, and social features in one React application.

- **Repository:** [Selvakumar-CSE/people_connect](https://github.com/Selvakumar-CSE/people_connect)
- **Languages:** Tamil and English
- **Primary region:** Tamil Nadu, India

## Features

- Browse and create community posts, comments, and alerts.
- View an area-based safety map and compare routes.
- Submit public reports and track review status.
- Find civic rights and public information.
- Create SOS and blood-supply alerts.
- Verify posts and submitted claims.
- Manage profiles, friend requests, direct messages, and todos.
- Look up and report vehicle information.
- Switch between Tamil and English.

## Tech stack

- React 19 and TypeScript
- TanStack Start and TanStack Router
- Vite 8 and Tailwind CSS 4
- MapLibre GL
- Supabase Auth, Postgres, Realtime, and Storage
- Nitro server output for SSR and API routes

## Local setup

### Requirements

- Node.js 20 or newer
- npm (or Bun)
- A Supabase project for live data and authentication

### Install and run

```bash
git clone https://github.com/Selvakumar-CSE/people_connect.git
cd people_connect/protidhwani-main
npm install
npm run dev
```

Vite prints the local URL when the development server starts.

You can run the project from the repository root instead:

```bash
npm run dev
```

This root script starts `protidhwani-main` as the application package.

## Environment variables

Copy the example file:

```bash
cp .env.example .env
```

```dotenv
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-or-publishable-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

- `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are browser-safe public configuration.
- `SUPABASE_SERVICE_ROLE_KEY` is server-only and required for username sign-in.
- Never add `VITE_` to a secret, commit `.env`, or expose the service-role key to client code.
- Existing email/password accounts continue to work while username sign-in is not configured.

## Supabase setup

Run the SQL files in the Supabase Dashboard SQL Editor in this order:

1. `supabase/schema.sql`
2. `supabase/community.sql`
3. `supabase/social.sql`
4. `supabase/todos.sql`
5. `supabase/emergency.sql`
6. `supabase/verify.sql`
7. `supabase/protest.sql`
8. `supabase/vehicles.sql`

Review each SQL file before applying it to an existing database. These scripts create tables, grants, indexes, triggers, storage access, and row-level security policies.

If signup returns `PGRST205`, open Supabase **Integrations → Data API**, enable the Data API, and ensure `public` is included in exposed schemas.

The app contains demo data and can be explored before Supabase is configured. Demo locations, incidents, profiles, vehicles, and alerts are illustrative—not live or official safety information. In India, call **112** for an emergency.

## Commands

```bash
npm run dev       # Start the development server
npm run build     # Create a production build
npm run preview   # Preview the production build
npm run lint      # Run ESLint
npm run format    # Format files with Prettier
```

## Project structure

```text
protidhwani-main/
  src/
    frontend/             UI, assets, hooks, demo data, and services
    backend/              Server helpers and auth functions
    routes/               TanStack file-based pages and API routes
    lib/mcp/              MCP tools and server integration
    server.ts             SSR server entry point
    start.ts              TanStack server middleware
    router.tsx            Router setup
    routeTree.gen.ts      Generated route tree
  supabase/               Database and RLS setup scripts
  public/                 Static source assets
  dist/                   Generated production output
```

Do not edit `src/routeTree.gen.ts` by hand. Generated build and deployment directories should not be committed.

## Deployment

`netlify.toml` configures Netlify for the Nitro server build. Set `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` in the hosting provider's environment settings before deploying.

## Contributing

Keep the Lovable-connected branch in a working state. Avoid rebasing or force-pushing published history, as that can disrupt synchronization with Lovable.

Before submitting a change:

```bash
npm run lint
npm run build
```

## License

Distributed under the MIT License. See [LICENSE](./LICENSE).
