## Jagannath Packaging Industries Website

Production-ready website for **Jagannath Packaging Industries** (Packaging Manufacturer, Silvassa, India).

### Tech stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide icons

### Pages

- `/` Home
- `/about` About
- `/products` Products
- `/quality` Quality
- `/contact` Contact (lead form, SMTP-ready)
- `/sitemap.xml` and `/robots.txt`

### Getting started

Install and run:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Configure company details

Update these values:

- `src/lib/site.ts`: company phone, email, address, and `NEXT_PUBLIC_SITE_URL`
- `.env.example` → copy to `.env.local` and set real values

### Lead form email (optional)

The contact form works without SMTP (it will capture leads in server logs).  
To email inquiries, set SMTP variables in `.env.local`:

- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`
- `LEAD_TO_EMAIL` (optional)

### Production build

```bash
npm run build
npm run start
```
