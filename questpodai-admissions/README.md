# QuestPodAI — Admissions Module

A Vite + React app wrapping `AdmissionModule.jsx`, with a Vercel serverless
function (`/api/ai/claude`) that proxies AI calls to Anthropic so the API key
never sits in the browser.

## Project structure

```
questpodai-admissions/
├── src/
│   ├── AdmissionModule.jsx   ← the module itself
│   └── main.jsx              ← mounts it
├── api/
│   └── ai/
│       └── claude.js         ← Vercel serverless function (AI proxy)
├── index.html
├── package.json
└── vite.config.js
```

## 1. Install dependencies

```bash
npm install
```

## 2. Get an Anthropic API key

Console → https://console.anthropic.com/settings/keys

## 3. Run it locally

Plain `vite dev` won't serve the `/api` folder — that only runs on Vercel's
infrastructure. Use the Vercel CLI for local dev so both the frontend and the
serverless function run together, matching production:

```bash
npm install -g vercel
vercel login
vercel dev
```

It'll ask to link/create a project the first time — say yes, accept defaults.
When it asks for environment variables, or afterwards, add your key:

```bash
vercel env add ANTHROPIC_API_KEY development
```//paste your key when prompted

Then open the local URL it prints (usually http://localhost:3000).

## 4. Deploy to Vercel

### Option A — CLI (fastest for a first deploy)

```bash
vercel        # deploys a preview
vercel --prod # promotes to your production URL
```

### Option B — GitHub (better for ongoing work)

```bash
git init
git add .
git commit -m "Initial commit"
```

Push this to a new GitHub repo, then in the Vercel dashboard:
**Add New → Project → Import** your repo. Vercel auto-detects Vite; leave the
build settings as default (`npm run build`, output directory `dist`).

Either way, **before your first real deploy**, add the API key in the
dashboard: **Project → Settings → Environment Variables**
→ `ANTHROPIC_API_KEY` → your key → apply to Production, Preview, and
Development → redeploy.

## 5. Before you point this at real students

- **Add auth to `api/ai/claude.js`.** Right now it's an open endpoint — anyone
  who finds your deployed URL can call it and spend your Anthropic credits.
  There's a `// TODO` marker at the top of the file for where to add it.
- **This app has no database.** All applicant data lives in React state and
  resets on every page refresh. Fine for demoing the Interest Signals /
  Insights flow to the customer; not fine for actually running admissions.
  Wiring this to your real Postgres backend is a separate, bigger step —
  Vercel serverless functions are stateless per-request, so if/when you do
  that you'll want a connection-pooled Postgres host (Neon, Supabase, or
  Vercel Postgres) rather than a long-lived connection like a traditional
  Express server would use.
- **Rate limit `/api/ai/claude`** if this goes anywhere near the open
  internet — Vercel has built-in options for this under Firewall/Rate
  Limiting in the dashboard, or add basic per-IP limiting in the function
  itself.
