# Next.js exercises

Run npm ci, copy .env.example to .env.local and set EMPLOYEE_PASSWORD for employee@example.com. Start with npm run dev. For production use npm run build followed by npm run start. Open / for the exercise links.

The app folder defines routes and the shared layout. Components holds reusable UI, services handles data and types describes its shape. Public contains the travel photos. The @/ alias in tsconfig.json starts at the project root. next.config.ts enables Cache Components and partial prefetching. package.json lists scripts and dependencies.

The server renders the date. The counter needs "use client" for browser clicks and React state. Static university information is built once. The server timestamp is generated for each request.

Promise.all starts the posts and comments requests together. Sequential fetching waits for the first response before starting the second. JSONPlaceholder simulates writes and reuses IDs, so new posts use negative IDs locally. Reloading restores the original list.

Try /books?state=empty, /books?state=error and /books/999. Compare /fresh-data with /cached-data using full reloads. Fresh data is fetched on every request. After 60 seconds the next request can receive the cached value while Next.js refreshes it in the background.

Authentication checks the login credentials. Authorization checks the session before returning dashboard data because anyone can request the URL directly. This mock uses one server process and loses sessions on restart. The HTTP-only cookie holds a random session ID. NEXT_PUBLIC_API_URL is visible in browser code. EMPLOYEE_PASSWORD stays on the server.
