# BuyBot – E-Commerce Checkout AI Agent

BuyBot is an intelligent checkout copilot that detects shopper hesitation, deploys personalized rescue offers, and spins up one-click payments via Stripe or Razorpay. The UI showcases real-time interventions, analytics, and optimization insights built for conversion teams.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS for styling
- Framer Motion for motion design
- Stripe & Razorpay SDKs for payments
- OpenAI (optional) for dynamic offer copy

## Local Development

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` to explore the interactive demo.

## Environment Variables

Copy `.env.example` to `.env.local` and provide credentials:

```text
STRIPE_SECRET_KEY=
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
OPENAI_API_KEY=
```

All integrations gracefully fall back to demo data when keys are absent.

## Key Features

- Persona-driven hesitation simulation with signal timeline
- AI-crafted offer generation with fallback templates
- One-click Stripe/Razorpay order creation via API routes
- Optimization dashboard: placement intelligence, pricing recommendations, experimentation log
- Production-ready styling and component architecture deployable to Vercel

## Deploy

```bash
npm run build
npm start
```

Use Vercel or your preferred platform for hosting (`vercel deploy --prod` recommended).
