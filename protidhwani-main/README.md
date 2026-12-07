# Protidhwani — People Connect for Tamil Nadu

**குடிமக்கள் குரல் · Citizens connected, communities safer**

Protidhwani is a bilingual civic community application for Tamil Nadu. It helps people share local updates, report public-safety concerns, discover community information, and reach emergency support. The interface supports **Tamil and English**.

> **Project repository:** [github.com/Selvakumar-CSE/people_connect](https://github.com/Selvakumar-CSE/people_connect)

## About the project

Local safety and civic information can be difficult to find when it is spread across group chats, social networks, and public notices. Protidhwani brings these community activities together in one place, with area-based feeds and tools for sharing and checking reports.

The application is designed around local communities in Tamil Nadu. Its location data and sample content include Chennai, Coimbatore, Madurai, Tiruchirappalli, Salem, Tirunelveli, Vellore, and Erode. A language switch lets users choose Tamil or English.

## Features

- **Community feed:** Browse local reports, discussions, alerts, and events; create posts, add media, comment, and support posts.
- **Safety map:** Explore area-level safety information, map layers, service locations, and route comparisons.
- **Emergency support:** Create an SOS alert, share location, view community alerts, and access emergency contact links.
- **Information verification:** Submit claims with sources and follow their review status.
- **Civic rights and public information:** Find rights resources, guidance, and community information.
- **Community connections:** Profiles, friend requests, and direct messages.
- **Vehicle safety reports:** Look up sample vehicle records and submit public-safety reports.
- **Tamil and English:** Switch languages from the language control; the selection is saved in the browser.

## Important note about sample data

The project includes sample/demo content so screens can be explored without a configured backend. Demo locations, incident counts, user profiles, vehicle records, and alerts are illustrative and are **not live or official information**. Do not rely on demo data to make emergency or safety decisions. In India, call **112** for an emergency.

Live authentication, data persistence, media storage, and realtime features require a configured Supabase project and the database setup below.

## Technology

- React 19 and TypeScript
- TanStack Start and TanStack Router
- Vite 8 and Tailwind CSS 4
- MapLibre GL for maps
- Supabase for authentication, Postgres, realtime updates, and storage

## Run locally

### Requirements

- Node.js (current LTS recommended)
- npm
- A Supabase project (optional for exploring demo mode)

### Install and start

```bash
git clone https://github.com/Selvakumar-CSE/people_connect.git
cd people_connect/protidhwani-main
npm install
npm run dev
```

Open the local address printed by Vite (normally [http://localhost:8080](http://localhost:8080)).

### Supabase configuration

Copy `.env.example` to `.env` and add the project URL and publishable/anon key from **Supabase → Project Settings → API**:

```dotenv
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-or-publishable-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

The service-role key is required for username sign-in and is server-only. Never prefix it with
`VITE_`, expose it to browser code, commit its value, or share it in chat. Add it as a server
environment variable in Vercel (**Settings → Environment Variables**, for Production and Preview
as needed) and in your local `.env`, then redeploy/restart. Existing accounts can use their email
and password while username sign-in is not configured.

New accounts choose a unique username at signup and can use it with their password to sign in.
Existing accounts can still sign in with their email until they set a username in their profile.
Run `supabase/schema.sql` in the Supabase SQL Editor so the `profiles.username` column, signup
trigger, grants, RLS policies and Tamil category labels are installed. If signup reports `PGRST205`,
open Supabase **Integrations → Data API** and verify the Data API is enabled and `public` is listed
under exposed schemas. Re-run `supabase/vehicles.sql` to refresh the Tamil demo vehicles.

To enable the database-backed features, run the SQL files in the Supabase SQL editor:

1. `supabase/schema.sql`
2. `supabase/community.sql`
3. `supabase/social.sql`
4. `supabase/todos.sql` — user-owned todos with row-level security
5. `supabase/emergency.sql`
6. `supabase/verify.sql`
7. `supabase/protest.sql`
8. `supabase/vehicles.sql`

These scripts configure the project tables and their access policies. Check the relevant SQL file before applying it to an existing database.

## Useful commands

```bash
npm run dev       # Start the development server
npm run build     # Create a production build
npm run preview   # Preview the production build
npm run lint      # Run ESLint
```

## Project layout

```text
src/
  components/   Shared UI and feature components
  data/         Demo and seeded location data
  hooks/        React hooks, including auth and language selection
  integrations/ Supabase client and generated database types
  lib/          Shared application helpers
  routes/       File-based TanStack routes
  services/     Data access and feature services
supabase/       SQL schemas and row-level security policies
public/         Static assets
```

## Links

- **GitHub repository:** [Selvakumar-CSE/people_connect](https://github.com/Selvakumar-CSE/people_connect)
- **Issues and suggestions:** [Open a GitHub issue](https://github.com/Selvakumar-CSE/people_connect/issues)

## License

This project is distributed under the MIT License. See [LICENSE](./LICENSE).
