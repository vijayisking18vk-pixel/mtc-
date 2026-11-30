# MTC N. THANIGA (எம்.டி.சி. என். தணிகா) — "The Route"
### Narrative 3D Scroll-Driven Personal Website | Makkal Sevagar, TVK Kolathur Chennai

> **"மக்களை விட்டு ஒருபோதும் பிரியாமல், மக்களோடு மக்களாக வளர்ந்த எளிய உழைப்பாளி."**  
> *"An ordinary working man who became a leader without ever leaving the people."*

---

## 🚌 1. Concept: "The Route" (பயணப் பாதை)

Thaniga drove an MTC bus across Chennai before becoming a grassroots people's leader. This entire website is conceptualised as **ONE BUS JOURNEY**.
- **Scrolling = Traveling along a route.**
- **Each life chapter is a BUS STOP** with the year displayed on its 3D amber dot-matrix stop sign.
- The 3D camera travels along a smooth curved CatmullRom spline through a stylised Chennai street at golden hour, transitioning across dawn (childhood), warm daylight (trades), night (MTC driving years), and radiant golden light (grassroots service).
- If WebGL is unavailable or the user has enabled `prefers-reduced-motion`, the site automatically switches to `<StaticStory />`, an elegant 2D layered parallax experience with zero layout shift or broken blank screen.

---

## 🎨 2. Brand Design System ("Turmeric & Terracotta")

| Role | Color | Hex Code | Purpose |
| :--- | :--- | :--- | :--- |
| **Primary** | Terracotta | `#C0462B` | Headers, hero badges, top board trim |
| **Secondary** | Turmeric | `#F0A81C` | Route lines, LED matrix dots, accents, highlights |
| **Dark Text/BG** | Teak | `#3B2416` | Text, ticket borders, dark mode backgrounds |
| **Main BG** | Cream | `#FBF1DC` | Main canvas background, warm paper tones |
| **Soft Accent** | Clay | `#E3B58A` | Subtle dividers, ticket notches, subtext |

### Typography
- **Tamil Headings**: `Noto Serif Tamil` (Weights 500, 700)
- **Tamil Body**: `Hind Madurai` (Weights 400, 500)
- **English Headings**: `Fraunces` (Soft, characterful serif)
- **English Body**: `DM Sans` (Clean, legible sans-serif)
- **Dot-Matrix Accent**: `Doto` / `DotGothic16` (Bus route boards, stop years, counters)

---

## 🚀 3. Getting Started

### Prerequisites
- Node.js `18.x` or `20.x` or higher
- npm / pnpm / yarn

### Installation
```bash
# Install dependencies
npm install

# Run the development server
npm run dev

# Open in browser:
# http://localhost:3000
```

### Production Build
```bash
npm run build
npm run start
```

---

## 📸 4. How to Replace Images & Media

### 1. Hero Image
- The current hero image is placed at `/public/hero.jpg`.
- To update, simply replace `/public/hero.jpg` with Thaniga's high-resolution portrait (recommended 1200x1200px or larger, WebP or JPG).
- The hero is automatically loaded with Next.js high priority and preloaded in `<head>` for instant LCP performance.

### 2. Gallery Photos
- Gallery images are located in `/public/gallery/`.
- Replace the placeholder files:
  - `service-food.jpg` (Vilayilla Unavagam community kitchen)
  - `service-milk.jpg` (Nutritious egg & milk distribution)
  - `service-study.jpg` (Padippagam library & study centre)
  - `relief-flood.jpg` (Vardah flood relief distribution)
  - `cadres-meeting.jpg` (Field meeting with grassroots volunteers)
  - `public-walk.jpg` (Walking with local residents)
  - `drainage-before.jpg` & `drainage-after.jpg` (Civic before/after case study)
  - `water-before.jpg` & `water-after.jpg` (Water pipe before/after case study)

---

## 🌐 5. How to Edit Bilingual Text (Tamil & English)

All text is centralized in a single typed configuration file:
👉 **`content/story.ts`**

Each stop has a structured schema:
```typescript
{
  id: "stop-1-egmore",
  stopNumber: 1,
  year: "1983",
  stopName: { ta: "எழும்பூர்", en: "Egmore" },
  headline: {
    ta: "1983 · எழும்பூரில் தொடக்கம்",
    en: "1983 · Humble Beginnings in Egmore",
  },
  text: {
    ta: [
      "சென்னை எழும்பூரில் 1983 மே 28 அன்று பிறந்தார்.",
      "பெற்றோர்: திரு. வி. நடராஜன் மற்றும் திருமதி என். குப்பம்மாள்.",
    ],
    en: [
      "Born on 28 May 1983 in Egmore, Chennai.",
      "Parents: V. Natarajan and N. Kupammal.",
    ],
  },
}
```
You can edit the Tamil and English sentences directly. No code changes are required elsewhere.

---

## ⚙️ 6. Site Configuration & Placeholders

All contact numbers, domain, and external links are configured in:
👉 **`config/site.ts`**

| Field | Placeholder | Purpose |
| :--- | :--- | :--- |
| `domain` | `https://mtcthaniga.com` | Used for SEO canonical URLs, Open Graph, and XML sitemaps |
| `whatsappNumber` | `+919840000000` | Target phone for prefilled WhatsApp grievance submissions |
| `email` | `contact@mtcthaniga.com` | Target email for grievance dispatch and correspondence |
| `enableOfficialTVKMark` | `false` | Set to `true` **only** if/when official TVK leadership grants clearance |
| `publishedBy` | `[NAME / ADDRESS]` | Publishing entity information displayed in the footer |

---

## 📍 7. Verified Biographical Facts

All biographical facts across all chapters are verified and confirmed authentic:
1. **Stop 2 (Primary Education)**: Vivekananda School, Corporation School, Janakiraman School (Classes 1–5), Jamalia Higher Secondary School (Classes 6–10).
2. **Stop 4 (Vijay Rasigar Mandram)**: Joined movement in 1998, 17 years Mandram Thunai Thalaivar, appointed 2020 Pagudhi Thalaivar.
3. **Stop 5 (MTC Bus Driving Tenure)**: 16 years Perambur depot government bus service before resigning to commit full-time to TVK.
4. **Stop 6 (TVK Positions)**: Progression through Student Wing District President, District President, to Chennai North West District Secretary, TVK.
5. **Stop 7 (Flood Relief & Welfare Schemes)**: ₹5,00,000 Vardah cyclone flood relief, Vilayilla Unavagam, nutritious milk & egg distribution, Padippagam study centre.
6. **Stop 8 (Grassroots Association)**: Cadre teamwork in Kolathur with VS Babu.

---

## 🎥 8. 3D Scene Architecture & Scroll-to-Camera Mapping

The 3D world is powered by `@react-three/fiber` and Three.js in `components/scene/BusRouteScene.tsx`:
1. **CatmullRom Spline**:
   - A 12-point 3D curve connects the journey from `Z = 10` (Stop 0 Hero) down to `Z = -295` (Final Stop Contact Hub).
2. **Scroll Synchronization**:
   - `useScrollRoute()` computes the normalized scroll progress `t` (0.0 to 1.0) across the webpage.
   - `camera.position` is smoothly interpolated (`lerp`) to `curve.getPointAt(t)`.
   - `camera.lookAt` looks ahead to `curve.getPointAt(t + 0.05)`.
   - Desktop cursor movement applies a subtle, non-nauseating parallax offset.
3. **Dynamic Atmosphere**:
   - `t < 0.25`: Dawn mist `#E8C5A5` for childhood.
   - `0.25 <= t < 0.45`: Warm daylight `#F5E6CC` for youth & trade skills.
   - `0.45 <= t < 0.65`: Night road ambience `#24140B` with glowing headlights for MTC driver years.
   - `t >= 0.65`: Golden hour radiance `#ECCBA3` for TVK leadership and community welfare.
4. **Performance Safeguards**:
   - DPR capped at 1.75 with `AdaptiveDpr`.
   - Automatically pauses rendering loop (`frameloop="never"`) when the browser tab is hidden (`document.hidden`).
   - Procedural geometry (low polygon count, zero heavy external `.glb` network downloads).

---

## 🚢 9. Deployment Guide

### Deploying to Vercel
1. Push this repository to GitHub or GitLab.
2. In the Vercel dashboard, click **"Add New Project"** and import the repository.
3. Framework Preset: **Next.js**.
4. Root Directory: `./`.
5. Click **"Deploy"**.

### Deploying to Netlify
1. Connect the Git repository in Netlify.
2. Build command: `npm run build`.
3. Publish directory: `.next`.
4. Netlify Next.js Runtime plugin will be automatically detected.
