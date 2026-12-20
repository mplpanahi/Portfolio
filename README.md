# Mohammad Panahi — Portfolio & Live Interactive Demos

Personal portfolio and showcase built with **Next.js (App Router)**, **React**, **TypeScript**, and **Tailwind CSS**, configured as a pure static export (`output: 'export'`) so it deploys for **$0 on Cloudflare Pages** and moves effortlessly to any **VPS (Nginx / Caddy)** later.

## Included Live Demos (No Backend Required)

- **`/demos/saas-analytics/` — PulseMetrics:** B2B SaaS analytics dashboard with dynamic timeframe filtering (`7D` / `30D` / `90D` / `1Y`), Recharts graphs, searchable/sortable customer table, add/delete records persisted in `localStorage`, and CSV export.
- **`/demos/storefront/` — Aura Store:** Modern e-commerce storefront with category/search/sort filters, quick-view product modal, finish variants, persistent cart drawer, `WELCOME10` promo code, and simulated checkout confirmation.
- **`/demos/ai-portal/` — BriefAI Portal:** Streaming-style project proposal generator (with saved drafts) and client invoice tracker with status cycling and live balance calculations.

## Local Development

```bash
npm install
npm run dev
```

Build static export (`out/`):

```bash
npm run build
```

## Deploy to Cloudflare Pages (Free + Custom `.com` Domain)

1. Push this project to a GitHub repository.
2. Open **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
3. Use these build settings:
   - **Framework preset:** `Next.js (Static HTML Export)`
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
4. Deploy — your site and all 3 live demos are immediately live on `*.pages.dev` with unlimited free bandwidth.
5. Connect your `.com` domain under **Custom domains** in Cloudflare Pages (automatic free SSL/HTTPS).

## Deploy to a VPS Later (Nginx Example)

After running `npm run build`, upload the generated `out/` folder to your server (e.g. `/var/www/portfolio`) and use:

```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;
    root /var/www/portfolio;
    index index.html;

    location / {
        try_files $uri $uri/ $uri/index.html =404;
    }

    location /_next/static/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```
