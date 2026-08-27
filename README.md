# Fitcltr

A culture-driven virtual wardrobe and outfit planning app — part of the [CLTR ecosystem](https://repcltr.com).

This repo is the web/API version of Fitcltr: a REST API and a web client, built as the first working
implementation ahead of the native iOS app described in the original roadmap below.

## Architecture

```
fitcltr/
├── api/   NestJS + Prisma + PostgreSQL REST API
└── web/   React + TypeScript client (Vite)
```

- **API** — JWT auth, closet CRUD with S3 image storage and Google Cloud Vision auto-tagging, outfit
  builder, gym-fit filtering.
- **Web** — Auth pages, closet upload/browse, outfit builder, gym-fits filter. Talks to the API over
  a plain REST/JSON contract, so a native iOS client (or anything else) can be built against the same
  API later.

## Getting started

### API

```bash
cd api
cp .env.example .env   # fill in DATABASE_URL, JWT_SECRET, AWS + Google Vision credentials
npm install
npx prisma migrate dev
npm run start:dev
```

Runs on `http://localhost:3000`.

### Web

```bash
cd web
cp .env.example .env   # set VITE_API_URL if the API isn't on localhost:3000
npm install
npm run dev
```

Runs on `http://localhost:5173`.

### Required external services

- **PostgreSQL** — any Postgres instance (local via Homebrew/Docker, or hosted: Supabase, Neon, Render).
- **AWS S3** — bucket for clothing item photos. Needs `AWS_REGION`, `AWS_ACCESS_KEY_ID`,
  `AWS_SECRET_ACCESS_KEY`, `AWS_S3_BUCKET`.
- **Google Cloud Vision** — auto-tags uploaded photos (labels + dominant color). Needs a service
  account key at the path in `GOOGLE_APPLICATION_CREDENTIALS`. Auto-tagging fails soft (an item still
  saves without AI tags) if this isn't configured.

## v1 scope

- Auth (register/login, JWT)
- Closet: upload clothing photos, categorize (top/bottom/shoes/outerwear/accessory), AI auto-tagging
- Outfit builder: combine closet items into named, rateable outfits
- Gym fits filter: flag gym items with performance tags (compression, breathable, moisture-wicking)
  and filter closet/outfits down to gym-only

Later phases (AI avatar, social feed, weather-aware suggestions, native iOS app) are tracked in the
original product roadmap below.

---

## Product roadmap (original concept)

### The Problem

Most people wear less than 20% of their wardrobe regularly. Not because they don't have good clothes —
but because they can't visualize combinations, forget what they own, and have no system for planning
fits.

Existing wardrobe apps are built for general fashion consumers. None of them are built for people who
care about *fit culture* — the gym aesthetic, the minimal performance look, the daily fit check
mindset.

**Fitcltr is.**

### v2 — Social *(After Launch)*

| Feature | Description |
|---------|-------------|
| 📲 **OOTD Feed** | Share your daily outfit to a public or friends-only feed |
| 🔥 **Fit Check Voting** | Post a fit, let your followers vote 🔥 or ❌ |
| 👥 **Follow System** | Follow people with similar style and get inspired by their closets |
| 🎯 **Style Challenges** | Community-themed weekly challenges (all black week, gym fits only, etc.) |
| ⭐ **Fit Rating** | Rate your own outfits after wearing them — AI learns your taste over time |

### v3 — Smart *(Data-Driven)*

| Feature | Description |
|---------|-------------|
| 🌦️ **Weather-Aware Suggestions** | Outfit suggestions adapt to your local forecast via Weather API |
| 📅 **Outfit Calendar** | Plan what you wear each day or week; integrates with your schedule |
| 🧳 **Trip Packing List** | Pick dates and a destination — AI builds a packing list from your actual closet |
| 💰 **Cost-Per-Wear Tracker** | See which items give you the most value based on how often you wear them |
| 🔁 **Rotation Reminders** | "You haven't worn this in 30 days" nudges to keep your wardrobe fresh |
| 👗 **Capsule Wardrobe Builder** | AI identifies the 10 items in your closet that unlock the most outfit combinations |
| 🔍 **Duplicate Detector** | Flags similar items you already own before you buy something redundant |
| 🛒 **Complete the Look** | AI finds similar items available online to fill gaps in your wardrobe |
| 🔔 **Price Drop Alerts** | Get notified when wishlisted items go on sale |

### v4 — Ecosystem *(CLTR Scale)*

| Feature | Description |
|---------|-------------|
| 🌐 **Cross-App Integration** | Connect with future CLTR apps (nutrition, training, community) |
| 🤝 **Brand Partnerships** | In-app drops and exclusive collections from culture-aligned brands |
| 📦 **Repcltr Deep Integration** | Early access drops, personalized recommendations, and loyalty rewards |
| 🏆 **Style Profile** | Full style persona built from your wardrobe, ratings, and habits — shareable as a card |

### Native iOS app

The original vision includes a native iOS app (SwiftUI, RealityKit avatar, Core ML on-device tagging).
That remains the long-term target; this web/API version is the fastest path to a real, usable, and
demoable product in the meantime, and the API is designed so the iOS app can consume it directly when
built.

## CLTR Ecosystem

Fitcltr is part of **CLTR** — a culture-driven ecosystem of lifestyle apps and brands.

| Product | Type | Status |
|---------|------|--------|
| [Repcltr](https://repcltr.com) | Performance Gymwear Brand | 🟢 Live |
| Fitcltr | Virtual Wardrobe & Outfit App | 🚧 In Development (web/API v1) |
| Future verticals | Nutrition, Training, Community | 🔮 Planned |

## Contact

📧 rabdeepsingh06@gmail.com
🔗 [linkedin.com/in/rabdeep-singh-1666b4270](https://linkedin.com/in/rabdeep-singh-1666b4270)

---

© 2026 Fitcltr — Part of the CLTR ecosystem.
