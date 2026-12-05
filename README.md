# Samer Ramses — Portfolio

Personal portfolio of **Samer Ramses**, Full-Stack Software Engineer — built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS 4**, and **Motion**.

---

## Featured Projects

| # | Project | Stack | Link |
|---|---|---|---|
| 01 | **FindDif** — Bilingual (EN/AR) Spot-the-Difference & 1v1 Multiplayer Game | Next.js, Supabase, Tailwind CSS | [Live](https://find-the-difference-game.vercel.app/) |
| 02 | **Technology-Mol** — Arabic RTL Electronics Storefront & Admin Dashboard | Next.js, Supabase, Fawaterak, Tailwind CSS | [Live](https://tech-mol.vercel.app/) |
| 03 | **Modrboon (مدربون)** — Digital Certificate Issuance & QR Verification SaaS (7,700+ live certificates) | Next.js, Firebase Firestore, jsPDF, QRCode, XLSX | [Live](https://modrboon.vercel.app/) |
| 04 | **WhatsApp Pro** — Multi-User WhatsApp Campaign, Scheduling & Broadcast Platform | Next.js, Node.js, Express, MySQL, Socket.IO, Baileys | Case Study |
| 05 | **Recommendy** — Personalized Scholarships & Internships Recommendation Platform | Next.js, ASP.NET API, MS SQL Server, SignalR, Stripe | [GitHub](https://github.com/Samer-Ramses/recommendy) |

---

## Highlights

- **Visual Project Showcase** with interactive technology filtering (`Next.js`, `Supabase`, `Firebase`, `Real-Time`, `Payments`).
- **Dedicated Project Pages (`/projects/[slug]`)** with full-resolution interactive screenshot galleries & keyboard-navigable Lightbox (`←`, `→`, `Esc`).
- **In-Site Resume Viewer (`/resume`)** embedding `Samer-Ramses-CV.pdf` with one-click download and full-screen view.
- **Full Technical SEO**:
  - Dynamic Open Graph social cards (`next/og`) for both the homepage and every individual project route.
  - Schema.org JSON-LD (`Person`, `WebSite`, `ItemList`, `SoftwareApplication`, `BreadcrumbList`).
  - Auto-generated `sitemap.xml`, `robots.txt`, and `manifest.webmanifest`.
  - Custom SVG favicon & Apple Touch Icon (`SR` monogram).

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Cache Components, Partial Prefetching)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS 4
- **Animation & Icons:** Motion (`motion/react`), Lucide React
- **Fonts:** Bricolage Grotesque, Plus Jakarta Sans, JetBrains Mono (`next/font/google`)

---

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables (for Production / Vercel)

Set your live production URL so canonical links, `sitemap.xml`, `robots.txt`, Open Graph images, and JSON-LD point to your deployed domain:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
```

---

## Project Structure

```text
src/
├── app/
│   ├── layout.tsx                      # Root layout, fonts & global SEO metadata
│   ├── page.tsx                        # Homepage + Person/WebSite/ItemList JSON-LD
│   ├── opengraph-image.tsx             # Dynamic 1200x630 homepage OG card
│   ├── icon.svg & apple-icon.tsx       # Custom SR browser tab & iOS icons
│   ├── sitemap.ts & robots.ts          # Search engine crawling & indexing
│   ├── manifest.ts                     # Web app manifest
│   ├── resume/page.tsx                 # In-site PDF Resume viewer & download
│   └── projects/[slug]/
│       ├── page.tsx                    # Project detail page (Suspense + JSON-LD)
│       └── opengraph-image.tsx         # Per-project dynamic OG social card
├── components/                         # Modular UI sections & Lightbox gallery
├── data/samer.ts                       # Single source of truth for profile & projects
└── lib/seo.ts                          # Canonical URL & Schema.org JSON-LD builders
```

---

## Connect

- **GitHub:** [github.com/Samer-Ramses](https://github.com/Samer-Ramses)
- **LinkedIn:** [linkedin.com/in/samer-ramses-50644a373](https://www.linkedin.com/in/samer-ramses-50644a373)
- **Email:** samerramses00@gmail.com
