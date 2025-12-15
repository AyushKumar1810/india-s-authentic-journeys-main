India's Authentic Journeys
==========================

Investor-focused overview for a concierge-style India travel planner that blends curated itineraries with modern UX. Built with React, TypeScript, Vite, Tailwind, and shadcn/ui for fast iteration and polished UI.

What this product does
----------------------
- Captures intent quickly: hero + CTA funnel and frictionless contact form.
- Communicates trust: clear value props, social-proof ready sections, honest destination framing.
- Guides discovery: “Must Visit” and “Why Travel With Us” blocks that spotlight curated routes and service strengths.
- Converts: contact form posts to formsubmit.co (or any backend you plug in) and toasts realtime feedback.

Why it matters (investor lens)
------------------------------
- Rising demand: India inbound/outbound travel is rebounding; users want credible, non-generic curation.
- Differentiation: tailored itineraries, human guidance, and transparent expectations vs. package spam.
- Velocity: Vite + TypeScript + shadcn/ui enable rapid A/B testing for copy, layout, and funnel tweaks.
- Extensible: hooks and UI primitives already structured to add auth, bookings, payments, and personalization.

Product surface
---------------
- Hero + navigation with smooth anchor jumps.
- Feature pillars describing personalization, pace, and honesty.
- Destination highlights via cards/carousel-ready components.
- Contact funnel with email + name + trip intent, async submission, and inline toasts.
- Responsive layout tuned for mobile-first.

Repository structure (high level)
---------------------------------
- root
	- bun.lockb
	- components.json
	- eslint.config.js
	- package.json
	- postcss.config.js
	- tailwind.config.ts
	- tsconfig*.json
	- vite.config.ts
	- public/
		- robots.txt
	- src/
		- main.tsx (app entry)
		- App.tsx / App.css / index.css (shell + styles)
		- assets/ (static assets)
		- components/
			- Navbar.tsx, HeroSection.tsx, MustVisitSection.tsx, WhyTravelWithUs.tsx, OneStopSolution.tsx, DestinationCard.tsx, ContactSection.tsx, Footer.tsx
			- ui/ (shadcn/ui primitives: button, input, dialog, etc.)
		- hooks/ (e.g., use-mobile, use-toast)
		- integrations/
			- supabase/ (client scaffold + types)
		- lib/
			- utils.ts (cn helper)
		- pages/
			- Index.tsx (landing), Auth.tsx, NotFound.tsx
	- supabase/
		- config.toml

Delivery stages
---------------
- Completed
	- Built responsive landing with navigation, hero, value props, and destination highlights.
	- Implemented contact funnel with async submit, toasts, and configurable target email.
	- Set up Tailwind + shadcn/ui, linting, and Vite/TS project config.
- In progress / upcoming
	- Integrate CRM/webhook (HubSpot/Pipedrive) for lead capture; add success metrics instrumentation.
	- Add social proof (testimonials, trip recaps) and rich media for destinations.
	- Personalization quiz → itinerary suggestions; schedule-a-call CTA.
	- Optional: Supabase-backed auth, saved trips, payments.

Tech stack
----------
- Frontend: React 18, TypeScript, Vite.
- UI: TailwindCSS, shadcn/ui (Radix under the hood), Lucide icons.
- State & hooks: Lightweight local state; hooks folder ready for expansion.
- Backend-ready: Supabase client scaffolded; current form submission uses formsubmit.co.

Quick start
-----------
1) Prerequisites: Node 18+ and pnpm/npm/yarn.
2) Install deps: `npm install` (or pnpm/yarn).
3) Env vars: create `.env.local` with at least:
	- `VITE_CONTACT_TARGET_EMAIL=ayushsri1810@gmail.com` (or your target inbox)
	- `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` if you enable Supabase features later.
4) Run dev server: `npm run dev` then open the shown local URL.
5) Build: `npm run build`; preview with `npm run preview`.

How contact works
-----------------
- Submits to `https://formsubmit.co` targeting `VITE_CONTACT_TARGET_EMAIL` (defaults to ayushsri1810@gmail.com).
- Shows success/error toasts and disables the button while sending.
- Swap in any email API or Supabase function by replacing the fetch call in `src/components/ContactSection.tsx`.

Customization & next steps
--------------------------
- Swap copy and imagery in `src/components/*` to match your brand story and destinations.
- Add CRM/webhook: connect the form to your CRM (HubSpot, Pipedrive) or a serverless function for lead scoring.
- Add social proof: testimonials, trust badges, recent trips.
- Add personalization: simple quiz → itinerary suggestions → schedule a call.

Roadmap ideas (investor friendly)
---------------------------------
- Authenticated traveler portal with saved trips and payments.
- Dynamic pricing and availability via partner APIs.
- AI-assisted itinerary drafts with human curation checkpoints.
- Analytics loop: track CTA-to-lead conversion, drop-off by section, and copy experiments.

Testing
-------
- Lint: `npm run lint`.
- Smoke: fill the contact form; expect toast on success/failure and cleared fields on success.

Pitch highlights
----------------
- Problem: Travelers drown in generic packages; trust and personalization are missing.
- Solution: Curated, human-led guidance with a fast, credible funnel.
- Moat path: data on traveler intent + curated supply + fast experimentation cycle.
- Status: Polished marketing surface, lead capture wired; ready to plug in CRM and payments.

