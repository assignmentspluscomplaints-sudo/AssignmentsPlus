# AssignmentsPlus

**AssignmentsPlus** is a dedicated academic support, 1-on-1 tutoring, proofreading, draft feedback, and referencing guidance studio engineered for university students across **Australia** and the **United Kingdom**.

Founded by **Umesh Kumar** — alongside sister platforms [Help With My Assignments](https://helpwithmyassignments.com/) and [Assigments Plus](https://assigmentsplus.in/).

## Key Highlights

- **Bespoke Kinetic Editorial Design** — Scroll-linked chapter spine, live AU/UK dual-hemisphere switcher, interactive annotation stage, Citation Doctor referencing sandbox, and tactile studio receipt pricing calculator.
- **Exact Multi-Currency Pricing Calculator** (`/calculator`) — Shared base rates across AUD, GBP, NZD, USD, CAD, and INR, covering essays, research papers, dissertations, case studies, programming, nursing, law, MBA, engineering, thesis, coursework, lab reports, and PPT presentations (`₹120 INR/slide` base).
- **Regional SEO Hubs** — Dedicated `/australia` (`en-AU`, AGLC4, APA 7th, Australian Harvard, AUD) and `/uk` (`en-GB`, OSCOLA, Cite Them Right Harvard, MHRA, GBP) landing pages with `hreflang` alignment.
- **Founder Personal Brand Page** — `/umesh-kumar` with verified biography, career timeline, education (MCA KUK, BLIS IGNOU), certifications, founded ventures, FAQs, and `ProfilePage` + `Person` JSON-LD schema with `sameAs` entity linking.
- **AI / GEO Ready** — `/llms.txt`, `/llms-full.txt`, `/index.md`, `/robots.txt` with `Content-Signal` directives, `/sitemap.xml`, `/rss.xml`, `/.well-known/mcp/server-card.json`, and `/api/mcp` JSON-RPC 2.0 endpoint.
- **16 Service Pages & 12 Original AU/UK Study Guides** — Answer-first structure, FAQPage schema, author attribution to Umesh Kumar, and zero vacant routes.

## Environment Variables

| Variable | Default | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://assignmentsplus.com` | Canonical site URL used in metadata, sitemap, schema, and `llms.txt`. |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | *(configured fallback)* | Web3Forms access key for `/contact` enquiries. |
| `GOOGLE_SITE_VERIFICATION` | *(optional)* | Google Search Console meta tag value. |
| `BING_SITE_VERIFICATION` | *(optional)* | Bing Webmaster Tools meta tag value. |

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run typecheck
npm run build
npm run start
```
