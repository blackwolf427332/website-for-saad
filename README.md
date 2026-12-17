# Sheikh Bros — Clothing Store

A responsive, static storefront starter designed for GitHub and Cloudflare Pages.

## Included
- Responsive fashion storefront
- Product catalog with category filters, search and sorting
- Shopping cart with quantity controls
- WhatsApp order hand-off
- Starter product admin page (`/admin.html`)
- No build step or package installation required

## Important limitations
This is a **front-end starter**, not a complete production e-commerce backend.

The starter admin page saves products in the current browser's `localStorage`. Changes are not shared with customers on other devices and can be lost if browser storage is cleared. The cart is also browser-local. WhatsApp checkout sends an order message; it does not process card payments, verify stock, calculate shipping, or create an order record.

Before accepting real orders at scale, add a server-side catalog/database (such as Cloudflare D1 with Pages Functions), protected admin authentication, server-side validation, order records, and a payment provider if online payments are needed. Never put secret API keys in front-end JavaScript.

## Configure before publishing
Open `config.js` and change:
- `whatsappNumber` to your store WhatsApp number in international digits-only format (Pakistan example: `92` + number, without `+` or spaces).
- `instagramUrl` to the store's real Instagram profile.

Replace sample product names, prices and image URLs with your actual inventory. Make sure you have permission to use every product image.

## Run locally
Open `index.html` in a browser. For a local web server, run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish with GitHub
1. Create a new GitHub repository, for example `sheikh-bros-store`.
2. Upload the contents of this folder to the repository root (not the containing folder).
3. Commit the files to the `main` branch.

## Deploy with Cloudflare Pages
1. In Cloudflare, open **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Select your GitHub repository.
3. Framework preset: **None**.
4. Build command: leave blank.
5. Build output directory: `/` (repository root).
6. Deploy.

Every push to the connected branch will trigger a new deployment.

## Admin page
Visit `/admin.html` to add/edit/delete products in that browser's local catalog. This is currently a demonstration/admin convenience only, not a protected multi-user publishing system. Do not expose sensitive business or customer data here.
