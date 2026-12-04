# MTC N. THANIGA (MTC N. தணிகா) — Official Portfolio & Civic Route

> **"மக்களை விட்டு ஒருபோதும் பிரியாமல், மக்களோடு மக்களாக வளர்ந்த எளிய உழைப்பாளி."**  
> *"An ordinary working man who became a leader without ever leaving the people."*

Official bilingual (Tamil & English) Next.js App Router portfolio and Kolathur civic resource for **MTC N. Thaniga**, Chennai North West District Secretary of Tamilaga Vettri Kazhagam (TVK).

---

## 🚌 Concept & Architecture

Built around MTC N. Thaniga's 16-year journey as an MTC city bus driver (`Perambur Depot · Route 46`) stepping into full-time public service in Kolathur:
- **Scroll-Driven Bus Journey (`/`)**: Scroll-pinned HTML5 bus-route windscreen (`HeroStop`), 9 milestone paper bus-ticket chapters (`Stops 1–9`), *The Victory Path Continues with Thalapathy* (`#victory-path`), Ground Archives (`#gallery`), and the Grievance Hub (`#contact`).
- **Civic & Electoral Dossiers**:
  - `/kolathur-constituency` — Kolathur assembly constituency facts, 2026 result, by-election status, and `FAQPage` + `Person` JSON-LD.
  - `/know-kolathur` — Local civic directory (pincode `600099`, Corporation Ward 64, RTO `TN 05`, Periyar Hospital, ornamental fish market, helplines).
- **Grievance Intake API (`/api/submit-grievance`)**: App Router `POST` handler submitting grievances directly to Google Forms alongside WhatsApp and email dispatch.

---

## 🎨 Brand Palette & Typography

| Role | Color | Hex | Usage |
| :--- | :--- | :--- | :--- |
| **TVK Maroon (`terracotta`)** | Maroon | `#800000` | Primary headers, badges, active states, route bar |
| **TVK Gold (`turmeric`)** | Gold | `#FFD700` | LED accents, highlights, high-contrast pills on maroon |
| **Deep Teak (`teak`)** | Deep Maroon-Black | `#2B0000` | Body typography on light canvases |
| **Warm Cream (`cream`)** | Off-White | `#FDFBF7` | Main light-mode canvas |
| **Metallic Gold (`clay`)** | Antique Gold | `#D4AF37` | Borders, dashed perforations, subtle dividers |

### Fonts
- **Tamil Script (Self-hosted)**: `TAU-Neythal` (`Regular`, `Bold`, `Italic` in `public/fonts/`) scoped to Tamil Unicode (`U+0B80–0BFF`) with `Noto Serif Tamil` and `Hind Madurai` fallbacks.
- **English & Accents (`next/font/google`)**: `Fraunces`, `Instrument Serif`, `DM Sans`, `Doto`, `DotGothic16`, and `Kavivanar`.

---

## 🛠 Tech Stack

- **Framework**: Next.js `16.5.0` (App Router) & React `19.3.1`
- **Language**: TypeScript `5.9.3` (`strict: true`)
- **Styling**: Tailwind CSS `4.3.5` (`@tailwindcss/postcss`) & CSS custom properties
- **Motion & Icons**: Framer Motion `15.0.0`, `lucide-react` `1.87.0`
- **Linting**: ESLint `9.39.5` with `eslint-config-next` `16.5.0` (`core-web-vitals` + `typescript`)

---

## 🚀 Getting Started

### Prerequisites
- Node.js `20.x` or higher
- npm

### Installation & Local Development
```bash
npm install
npm run dev
```
The app runs locally at [http://localhost:3001](http://localhost:3001).

### Linting, Type-Checking & Production Build
```bash
npm run lint
npx tsc --noEmit
npm run build
npm run start
```

---

## 📁 Project Structure

```text
app/
├── api/submit-grievance/route.ts   # POST handler for Google Forms grievance registry
├── know-kolathur/page.tsx          # Local Kolathur civic guide (Server Component)
├── kolathur-constituency/page.tsx  # Constituency facts & FAQs (Server Component)
├── layout.tsx                      # Root layout, Metadata API, next/font, Person JSON-LD
├── manifest.ts                     # PWA manifest (/manifest.webmanifest)
├── not-found.tsx                   # Custom 404 route board (Server Component)
├── page.tsx                        # Main scroll-route landing page
├── robots.ts                       # /robots.txt
└── sitemap.ts                      # /sitemap.xml
components/
├── chapters/                       # HeroStop, BusStopSign, ChapterStopCard, VictoryPathSection
├── form/                           # ContactSection (Grievance intake + WhatsApp/Email)
├── gallery/                        # GallerySection (Filterable field dispatches)
└── ui/                             # Header, Footer, NextStopStrip, ScrollRouteProgress, ChennaiSceneryStrip
config/site.ts                      # Site domain, route labels, contact & social links
content/story.ts                    # Centralized Tamil & English copy, stages & media entries
lib/                                # LanguageContext, ScrollContext, cn() utility
public/                             # Fonts (public/fonts/), hero media, story photos & icons
styles/globals.css                  # Tailwind v4 @import, @theme tokens & custom CSS
```

---

## 🚢 Deployment

### Vercel
1. Push the repository to GitHub.
2. Import the project in Vercel (**Framework Preset**: `Next.js`, **Root Directory**: `./`).
3. Deploy — `npm run build` compiles static pages and the `/api/submit-grievance` serverless route automatically.

### Self-Hosted / Node
```bash
npm ci
npm run build
npm run start
```
