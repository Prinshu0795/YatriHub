# YatriHub

An India travel planner built with React, TypeScript, Tailwind CSS, PHP and MySQL. The client and the JSON API share an origin. A visitor can explore and plan without an account, then sign in to keep a trip or a favourite.

## What works

- Enter a source and destination across India. Dates and group size are optional. The initial estimate assumes three days and two travellers with return travel. See [data sources and refresh instructions](data/README.md).
- Compare estimated travel times and costs, nearby stations, attractions, local advisories where available and general scam precautions. Selected transport, comfort level and return preferences carry into a saved route.
- Browse ten illustrated guides by city, region, interest or attraction. Each guide includes nine suggested stops, a local food idea and an official tourism link.
- Choose dates and group size, edit stops, rearrange the daily route, add days, keep notes and print the itinerary. The planner starts with up to three days of suggestions. Extra days are left open for custom stops.
- Set a daily allowance in rupees per person. Route totals add the estimated journey fare to the daily allowance multiplied by days and travellers. The editor uses rounded midpoints. Confirm actual prices, access and opening times with providers.
- Use Google Maps links for directions, accommodation, food, parking and public toilets. Following a link sends the selected search or stops to Google.
- Register, sign in, save destinations, manage private trips, sign out and permanently delete an account. Revision checks protect trips against stale edits.

The imagery is AI-generated illustration. This project does not process bookings, take payments, dispatch emergency services, or provide live fares or weather. There is no mail-based password recovery.

## Safety and offline use

- On HTTPS or localhost, build the site and open it once while online. Choose **Keep offline** in a trip. One device-local snapshot includes the plan, private notes and the latest available community reports. Opening the app offline shows this kit, helplines and bundled advisories. Account responses, external map tiles and third-party links are excluded from the service worker cache. A browser can evict stored data. Use a private device, check the kit before leaving and remove it after use. Sign-out clears the kit.
- **Safety** offers an interactive OpenStreetMap, emergency calls, directories and operator links. Official desks are approximate points from agency listings. Verify hours. Calls require phone service. Radar is opt-in for an open browser tab. Exact fixes remain in memory for local distance checks. Radar requests nearby reports using a centre rounded to 0.1 degrees. External map searches send the chosen search location to Google Maps when opened. Public pins use coordinates chosen by the reporter.
- Each signed-in account can post up to five reports a day and vote once per report by another user. A confirmation adds one point, a dispute removes two, and the score drops every 14 days. Two confirmations and a score of at least two enable community alerts. Strongly disputed reports and unconfirmed reports older than 14 days are filtered. The feed expires entries at 60 days. The vote score cannot establish authenticity. No crime-rate ranking is inferred from the map.
- Compare like-for-like payments within a selected place over 90 days. The checker uses one payment per account and item, requires three contributors, trims both tails by 20% at five or more samples, and flags quotes more than 25% above the resulting mean. These thresholds are product choices. Report and price expiry filters visibility. Account deletion cascades to contributions.
- **Ask Yatri** uses local travel data and a small offline topic matcher. Open-ended replies use the [browser Prompt API](https://developer.chrome.com/docs/ai/prompt-api) where available. The optional alternative uses [wllama](https://github.com/ngxson/wllama) and [SmolLM2 360M Instruct Q4_K_M](https://huggingface.co/bartowski/SmolLM2-360M-Instruct-GGUF) under Apache 2.0. It fetches roughly 281 MB after user opt-in, checks the model digest and stores weights locally when space permits. Remove the model inside the assistant. Neither option requires a paid API key. Generated answers can be wrong. Emergency contacts and safety prompts use curated information. Read-aloud uses the device’s speech service.

## Run locally

For the safety features, run `php server/setup.php` on MySQL. For PostgreSQL, apply [the safety migration](supabase/migrations/20261228180911_traveller_safety.sql) once after the base schema, including for new installations. Run `python tests/safety.py` on a built site to check simulated geolocation, prices, emergency links, assistant tools and offline reloads. The Vite development server does not install the service worker.

When upgrading an existing installation, apply [the MySQL migration](data/mysql-journeys.sql) or [the PostgreSQL migration](data/postgres-journeys.sql) to the application database once before deploying PHP. New installations include these columns.

Use Node 24 LTS or a compatible recent release, npm, PHP 8.4+ with PDO MySQL and mbstring, and MySQL 8.4. Run commands from the repository root. If using XAMPP on Windows, use its php.exe and a separate MySQL 8.4 server. The SQL uses MySQL syntax.

1. Create a dedicated database and a user in the MySQL console. Replace the sample password with a unique random password. Use the correct host for the account.

   ```sql
   CREATE DATABASE yatrihub CHARACTER SET utf8mb4;
   CREATE USER 'yatri'@'localhost' IDENTIFIED BY 'REPLACE_WITH_A_RANDOM_PASSWORD';
   GRANT SELECT, INSERT, UPDATE, DELETE, CREATE, REFERENCES ON yatrihub.* TO 'yatri'@'localhost';
   ```

2. Copy `.env.example` to `.env` and set the connection values. The PHP loader reads simple INI values. Environment variables take priority. Keep the file private and outside the document root.
3. Install, set up the database, build the site and start the local server.

   ```sh
   npm ci
   php server/setup.php
   npm run build
   php -S 127.0.0.1:8081 -t dist server/router.php
   ```

Open [the local site](http://127.0.0.1:8081). For live UI development, leave PHP running, run `npm run dev` in a second terminal and open the address Vite prints. Vite proxies requests under `/api` to PHP. Rebuild after edits to update the site on port 8081.

The setup script creates missing tables and upserts the guides in [server/guides.json](server/guides.json). It preserves users, favourites and trips. Keep slugs stable and add explicit migrations for future schema changes.

## Verify

Use an isolated local database for checks. With the server running, run the commands below. The tests create temporary users and remove them on success. Use `TEST_URL` to point both suites at another localhost port. Authentication is limited to 30 attempts per IP per ten-minute window, including test registrations and deletions.

```sh
npm run build
npm test
python -m pip install playwright
python -m playwright install chromium
python tests/browser.py
```

The Node integration suite checks JSON validation, CSRF, session rotation, account isolation, data persistence, stale updates and deletion. The browser suite drives sign-up, sign-in, search, dates, trip editing, favourites and deletion on desktop and mobile. Screenshots are written to the ignored `.local` directory.

## Hosted deployment

Vercel builds the React site using `vercel.json`. Its `/api/*` rewrite keeps the API on the browser's origin, including HTTP-only session cookies. The frontend build removes the Apache files. Public guides ship with the site so visitors can browse while the free API instance wakes up. Account operations require a live API session.

Render builds the root Dockerfile from `main` and runs PHP and Apache on port 10000. Use `/api/health` for readiness. Configure the database only in the Render service environment. The default local driver remains MySQL.

For a new hosted PostgreSQL installation, run [server/postgres.sql](server/postgres.sql) once as the database owner in a dedicated database. Set a unique random password for the restricted `yatri_app` login through a secure administrator connection. Run `node deploy/seed-postgres.mjs` and apply its SQL as the owner to load or refresh the public guides. Keep the `yatrihub` schema outside the Data API. Do not give the PHP service an administrator login.

Set `APP_ENV=production`, `DB_DRIVER=pgsql`, `DB_HOST` to the project's Supabase session pooler hostname, `DB_PORT=5432`, `DB_NAME=postgres`, `DB_USER=yatri_app.<project-ref>` and `DB_PASSWORD` to the private login password. The container verifies the server hostname and certificate with the [Supabase public database CA](https://supabase-downloads.s3-ap-southeast-1.amazonaws.com/prod/ssl/prod-ca-2021.crt). Update the bundled certificate before its April 2031 expiry or if Supabase rotates the CA. Set `DB_CA` to override the trusted CA file. Leave `DB_SETUP` unset for PostgreSQL. Never prefix database variables with `VITE_`.

When moving the API, update the external destination in `vercel.json`. Verify the health endpoint, a deep link and the sign-in flow over HTTPS. PHP sessions use the local filesystem and can expire on redeploy or when the free service sleeps. Saved trips and accounts live in PostgreSQL. For production traffic, use always-on hosting, durable session storage, database backups and monitoring.

## Deploy on Apache 2.4

1. Build with `npm ci && npm run build`. Copy `dist/` including its hidden `.htaccess` and the sibling `server/` directory into the same release folder. Only `dist/` is public. Use a PHP handler for `.php`, enable mod_rewrite and mod_headers, and allow the supplied overrides. Example inside the virtual host

   ```apache
   DocumentRoot "/srv/yatrihub/dist"
   <Directory "/srv/yatrihub/dist">
       Options FollowSymLinks
       AllowOverride FileInfo Options Indexes
       Require all granted
   </Directory>
   ```

2. Use HTTPS, redirect HTTP before requests reach the app, and set `APP_ENV=production`. Only local mode permits a session cookie without the Secure attribute. Set the database variables in the PHP runtime or in a protected `.env` beside `server/`. Use a local or private database connection. Disable PHP error display and enable protected error logging.
3. Run `php server/setup.php` with the setup credentials before switching traffic. Give the runtime account only SELECT, INSERT, UPDATE and DELETE on this database. Use a dedicated PHP session directory outside the document root, with a two-hour session lifetime. Use shared session storage if running multiple replicas.
4. Check that `/api/guides` returns ten guides, `/destinations/jaipur` loads directly, and session cookies work through the actual HTTPS host. If using a reverse proxy, configure trusted client IP forwarding at the web server so the auth limiter sees individual visitors.
5. Set up database backups, test a restore and monitor errors before going public. Review retention, account recovery and privacy requirements for your launch. Keep all local credentials, test screenshots, database files and development servers private.

## Project layout

| Path | Purpose |
| --- | --- |
| `src/` | React screens, session state, date and cost helpers, styles |
| `server/` | PHP request handlers, schema, setup and guide data |
| `public/` | Brand mark, WebP illustrations and Apache entry files |
| `tests/` | API integration and Chromium tests |
| `dist/` | Generated deployment document root |
