# HotCheetah - Luxury Robotic Companion Platform

A mobile-first, Tinder-like luxury robotic animal configuration platform. Users swipe through chassis and animal options, customize their robotic companion, save builds, compare configurations, and submit for concierge review or purchase.

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:3000 - the database auto-seeds on first API request.

## Demo Account

| Role  | Email                  | Password |
|-------|------------------------|----------|
| Admin | admin@hotcheetah.com   | admin123 |

## Features

- **Swipe Discovery** - Tinder-like card interactions for chassis & animals
- **5 Product Tiers** - Elite Bespoke ($75K-$250K+), Premium Standard ($25K-$75K), Mini ($5K-$15K), Digital Twin ($99-$999), Membership ($29-$199/mo)
- **14 Animals** - Mammals, reptiles, birds, mythical creatures (Cheetah, Wolf, Lion, Panther, Dire Wolf, Python, Anaconda, Rattlesnake, Komodo Dragon, Hawk, Eagle, Exotic Parrot, Ostrich, Phoenix)
- **12 Chassis Frames** - Quadruped, serpentine, avian in multiple sizes
- **Full Customization** - Speech, movement, finish, personality, intelligence, safety
- **Build Management** - Save, resume, duplicate, compare builds
- **7 Submission Workflows** - Quote, preorder, concierge, digital activation, waitlist, lease, upgrade
- **Membership Plans** - Explorer, Collector, Apex tiers with upgrade packs
- **Admin Dashboard** - Users, builds, submissions, manage availability
- **Recommendation Engine** - Scores animals based on user preferences
- **Premium Dark Theme** - Amber/orange accents, Framer Motion animations

## Tech Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4
- Framer Motion
- SQLite via better-sqlite3
- Custom session auth (cookie + base64 token)
- Lucide React icons

## Project Structure

```
src/
├── app/           # 16 pages + 11 API routes
├── components/    # UI, layout, swipe components
└── lib/           # DB, auth, seed, recommendations, utils
```

## API Routes

| Endpoint | Description |
|----------|-------------|
| POST /api/auth/signup | Create account |
| POST /api/auth/login | Sign in |
| POST /api/auth/logout | Sign out |
| GET /api/auth/session | Check session |
| GET /api/animals | List animals |
| GET /api/chassis | List chassis (filter by tier) |
| GET /api/tiers | Product tiers |
| GET/POST/PUT /api/builds | Build CRUD |
| GET /api/memberships | Membership plans |
| POST /api/submissions | Submit requests |
| GET /api/recommendations | AI recommendations |
| GET/PUT /api/admin | Admin operations |
| GET/PUT /api/users | User profile |
