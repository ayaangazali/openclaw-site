# OpenClaw — Site

Marketing site for **OpenClaw**, an open AI agent platform with a soul.

Built with Next.js 16 (App Router), Tailwind v4, TypeScript. Static, fast, Vercel-ready.

## Local

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build

```bash
npm run build
npm start
```

## Deploy on Vercel

1. Push this repo to GitHub.
2. Import in Vercel — framework auto-detected as Next.js.
3. No env vars needed. Click Deploy.

## Stack

- Next.js 16.2 + Turbopack
- React 19
- Tailwind CSS v4
- TypeScript

## Performance

- Single static landing page, no runtime data fetching
- Fonts self-hosted via `next/font` (no layout shift, no third-party requests)
- `compress: true`, source maps off in prod, console stripped
- All animations CSS-only, GPU-friendly

## License

MIT
