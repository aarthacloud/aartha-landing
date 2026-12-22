# AARTHA Business Suite — Interactive Landing Page

Standalone landing page for **AARTHA Business Suite**, built with React 19, TypeScript, Vite, and Framer Motion.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploy to Cloudflare Workers (Static Assets)

Connect this repository in **Cloudflare Dashboard → Workers & Pages**:

- **Framework preset**: Vite
- **Build command**: `npm run build`
- **Build output directory**: `dist`

Or deploy via Wrangler CLI:

```bash
npm run build
npx wrangler deploy
```
