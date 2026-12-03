import { pending, type Project } from "./types";

/**
 * Featured projects.
 *
 * Every claim here was checked against David's repositories (Nov 2026). Each
 * feature, milestone and architecture part is marked by what exists in code:
 * built · in-progress · planned · experimental. Never promote one until it works.
 *
 * Screenshots: put images in /public/images/projects/<slug>/ and list them in `media`.
 */
export const projects: Project[] = [
  // ───────────────────────────────────────────────────────────────── JIPANGE
  {
    slug: "jipange",
    name: "Jipange",
    category: "Fintech / Personal Finance",
    summary:
      "A Kenya-first personal finance app that turns M-Pesa messages into a clear picture of where your money goes.",
    status: "private-development",
    visibility: "private",
    order: 1,
    visual: "ledger",
    caseStudyState: "incomplete",
    stack: ["Flutter", "Dart", "Riverpod", "go_router", "Isar", "Supabase", "PostgreSQL", "Kotlin"],
    features: [
      { label: "Sign-up, login and password reset", state: "built" },
      { label: "Onboarding with income selection", state: "built" },
      { label: "Manual expense entry, list and filters", state: "built" },
      { label: "Spending dashboard with category breakdown", state: "built" },
      { label: "Offline-first storage on the device", state: "built" },
      { label: "Sync to Supabase that skips duplicates", state: "built" },
      { label: "M-Pesa message simulator for web testing", state: "built" },
      { label: "M-Pesa SMS parsing on Android", state: "in-progress" },
      { label: "Import from pasted statements or messages", state: "planned" },
      { label: "Budgets", state: "planned" },
      { label: "Financial goals", state: "planned" },
      { label: "AI-assisted financial insights", state: "planned" },
      { label: "Hybrid AI architecture", state: "planned" },
    ],
    links: {},
    caseStudy: {
      overview:
        "Jipange (Swahili for \"get organised\") is a personal finance app designed around how money actually moves in Kenya. Most everyday transactions happen through M-Pesa, so the app starts from M-Pesa messages rather than bank feeds.",
      problem:
        "Most budgeting apps assume card payments and bank integrations. In Kenya, much everyday spending happens through mobile money, and the record of it is scattered across SMS confirmations. Tracking it by hand is tedious, so most people never get a clear view of their spending.",
      targetUsers: pending("Who Jipange is for, e.g. people in Kenya who pay mostly through M-Pesa"),
      solution:
        "Read the transaction messages people already receive, turn them into structured expenses, and build budgeting, goals and insights on that data. Data is stored on the device first, so the app is fast and works offline, and it syncs to Supabase for accounts and backup.",
      role: "Solo project. I wrote the product and technical plan, designed the architecture and built the prototype.",
      architecture:
        "The prototype is a Flutter app organised in four layers: presentation (pages, widgets and Riverpod providers), domain (models and business logic), data (repositories, adapters and parsers) and core (theme, utilities and shared widgets). Expenses go through a repository interface with three implementations: local (Isar), remote (Supabase) and a mock for the web build. On Android, a native Kotlin component reads M-Pesa SMS messages and passes them to Flutter through a platform channel.",
      technologyChoices: [
        {
          name: "Flutter",
          reason: "One codebase for Android, where SMS parsing is possible, and the web, which is the fastest place to develop and test.",
        },
        { name: "Isar", reason: "A fast on-device database, so the app works offline and keeps data local by default." },
        { name: "Supabase", reason: "Authentication and Postgres from one service, without running a custom backend." },
        { name: "Kotlin", reason: "Reading SMS needs native Android access, which Flutter cannot do on its own." },
        pending("Confirm the stack to present: the Flutter prototype only, or the prototype followed by a planned React/TypeScript/Vite PWA"),
      ],
      decisions: [
        {
          title: "Local-first, then sync",
          body: "Expenses are saved on the device first. On startup the sync service uploads anything unsynced, then downloads cloud records as a backup. The app stays usable on a poor connection.",
        },
        {
          title: "Duplicate-safe sync",
          body: "When downloading, a cloud record is skipped if the device already has it, matched by ID or by M-Pesa transaction code, so the same payment is never counted twice.",
        },
        {
          title: "Swappable data sources",
          body: "The app depends on one expense repository interface. Local, Supabase and mock implementations can be swapped, which is how the web build runs without real SMS access.",
        },
        {
          title: "Per-user access in the database",
          body: "The Supabase setup defines row-level security policies, so each user can only read, add, change or delete their own expenses, enforced by the database, not just the app.",
        },
        {
          title: "AI deferred until the data is right",
          body: "The project plan explicitly leaves AI features out of the first version. Insights are only as good as the transaction data underneath them, so ingestion and storage come first.",
        },
        pending("Explain the hybrid AI architecture: what runs on the device, what calls a model, and why"),
      ],
      challenges:
        "M-Pesa confirmations arrive as free text. The current parser matches the transaction code and amount; other details in the message, such as who was paid, are not extracted yet, which is why parsing is still in progress. Reading SMS is only possible on Android, so the web build relies on a simulator and mock data, and real messages can only be tested on a device.",
      lessons: pending("Trade-offs and what building Jipange has taught you so far"),
      media: [],
      status:
        "Private development. The Flutter prototype has working authentication, onboarding, expense tracking, a dashboard and sync. M-Pesa parsing on Android is in progress. Statement import, budgets, goals and AI insights are planned. It has not been released.",
      architectureDiagram: {
        caption:
          "Jipange's prototype architecture: a layered Flutter app that stores data on the device first and syncs to Supabase.",
        layers: [
          {
            label: "Presentation",
            link: "reads and writes through Riverpod providers",
            nodes: [
              { name: "Flutter pages & widgets", detail: "Auth, onboarding, expenses, dashboard", state: "built" },
              { name: "Riverpod + go_router", detail: "State and navigation", state: "built" },
            ],
          },
          {
            label: "Domain & data",
            link: "local first · sync on startup",
            nodes: [
              { name: "Expense repository", detail: "Local, Supabase and mock implementations", state: "built" },
              { name: "Sync service", detail: "Uploads unsynced, downloads backups, skips duplicates", state: "built" },
              { name: "M-Pesa parser", detail: "Transaction code and amount", state: "in-progress" },
              { name: "AI insights", detail: "Deferred until the data layer is solid", state: "planned" },
            ],
          },
          {
            label: "Storage & platform",
            nodes: [
              { name: "Isar", detail: "On-device database", state: "built" },
              { name: "Supabase", detail: "Auth and Postgres with row-level security", state: "built" },
              { name: "Android SMS reader", detail: "Native Kotlin via a platform channel", state: "in-progress" },
            ],
          },
        ],
      },
      milestones: [
        { label: "Authentication", state: "built" },
        { label: "Onboarding", state: "built" },
        { label: "Local expense storage", state: "built" },
        { label: "Manual expense input", state: "built" },
        { label: "Dashboard", state: "built" },
        { label: "Sync to Supabase", state: "built" },
        { label: "Web testing support", detail: "Mock data and an M-Pesa simulator", state: "built" },
        { label: "M-Pesa auto-expense creation", detail: "Android only", state: "in-progress" },
        { label: "After the first version", detail: "AI features, deeper analytics, notifications", state: "planned" },
      ],
    },
  },

  // ──────────────────────────────────────────────────────────────────── KADI
  {
    slug: "kadi",
    name: "Kadi",
    category: "Gaming / Real-time Applications",
    summary:
      "The Kenyan card game, live in the browser: private tables for 2–4 players and bots, run by an authoritative game server on a tested rules engine.",
    status: "live",
    visibility: "private",
    order: 2,
    visual: "cards",
    caseStudyState: "complete",
    stack: ["TypeScript", "Next.js", "React", "Node.js", "Socket.IO", "SQLite", "WebRTC", "Fly.io", "Vitest", "Playwright"],
    features: [
      { label: "Rules engine implementing the full written spec, with seeded randomness", state: "built" },
      { label: "Authoritative Socket.IO server: every move validated, each player sees only their own hand", state: "built" },
      { label: "Guest play, private tables with 6-letter codes and WhatsApp invites", state: "built" },
      { label: "2–4 players, with bots to fill empty seats", state: "built" },
      { label: "Idempotent, versioned actions", state: "built" },
      { label: "Reconnection with a 30-second grace period, and game recovery after a server restart", state: "built" },
      { label: "Classic and Brutal game modes, with optional penalty stacking", state: "built" },
      { label: "Turn timer, rematch, mobile layout and 8 card themes", state: "built" },
      { label: "Voice chat between players (WebRTC); reliability on mobile data still being worked on", state: "in-progress" },
      { label: "Player accounts, profiles, streaks and a leaderboard", state: "in-progress" },
    ],
    links: { live: "https://kadi-ke.fly.dev" },
    caseStudy: {
      overview:
        "Kadi is a popular Kenyan card game with many house rules. This project brings it to the browser: 2–4 players at a private table, playing as guests with no sign-up, against friends, bots or both. It is live at kadi-ke.fly.dev.",
      problem:
        "Card games look simple, but their rules are full of edge cases: several cards played at once, question cards, wild cards, the moment a player must declare \"Kadi\", and rules that block certain finishing cards. If those rules are scattered through UI and network code, the game becomes buggy and impossible to change. Multiplayer adds a second problem: players must not be able to cheat by seeing other hands or sending invalid moves.",
      targetUsers:
        "People who want to play Kadi with friends online: 2–4 players at a private table, invited with a code or a WhatsApp link, joining as guests without creating an account. Bots fill seats when friends aren't around.",
      solution:
        "Build the rules first, as a pure and fully tested engine, then put an authoritative server in front of it. Clients only send intentions (\"play these cards\"); the server validates them against the engine and sends each player a view containing only their own hand. Live games run in memory, and every change is saved, so a server restart doesn't lose a game.",
      role: "Solo project. I wrote the rules specification and the architecture, and built the engine, the game server and the UI with an AI coding assistant (Claude), in small pull requests checked by CI. A written rule keeps all game logic out of the UI.",
      architecture:
        "A TypeScript monorepo. packages/game-engine is a deterministic rules engine with no UI or network code; it applies actions, produces per-player views and drives the bots. packages/shared holds the typed socket event contract and the parsers every payload passes through. apps/server owns rooms, turn timers, a bot worker pool and persistence. apps/web is the Next.js UI, and its server attaches the game server on the same port, so one process on one Fly.io machine serves both. During a game the room lives in memory; after every change the full room, including the hidden deck, is written to SQLite on a Fly volume and reloaded on boot. Voice chat runs browser to browser over WebRTC, with the server only passing set-up messages. Pushes to main deploy automatically through GitHub Actions.",
      technologyChoices: [
        {
          name: "TypeScript",
          reason: "One language and one set of types across the rules engine, the shared event contract, the game server and the UI.",
        },
        { name: "Socket.IO", reason: "Persistent two-way connections so every player sees each move as it happens." },
        {
          name: "SQLite",
          reason: "Live games are held in memory on one machine, so SQLite on a disk volume is enough to recover them after a restart. Postgres is deferred until the game needs to scale out.",
        },
        { name: "Fly.io", reason: "A long-running process for WebSockets, with the web app and game server sharing one port." },
        { name: "WebRTC", reason: "Voice goes directly between browsers, so no audio passes through the game server." },
        { name: "Vitest", reason: "Fast tests for the engine, including hundreds of seeded full-game simulations." },
        { name: "Playwright", reason: "Real multi-browser games with 2, 3 and 4 players, including one on a phone-sized screen." },
      ],
      decisions: [
        {
          title: "Rules engine first",
          body: "The engine was built and tested before any multiplayer code. Every rule can be verified on its own, and seeded simulations play 450 full games to catch rule interactions a hand-written test would miss. The same seed always replays to the same final state.",
        },
        {
          title: "The specification is the source of truth",
          body: "Rules live in a written spec with numbered decisions (D-001 to D-035). A rule changes in the spec first, then in code and tests, which keeps house-rule debates out of the codebase.",
        },
        {
          title: "Authoritative server, intent-only clients",
          body: "The browser never decides what is legal. It sends an intent, and the server validates it and responds with a per-player view. Deck order and the random seed never leave the server, and bots decide from the same limited views, so they can't see hidden cards either.",
        },
        {
          title: "Rule changes never alter a running game",
          body: "Each game stores the rule set it started with. New rules and modes, such as Brutal, are added as named options, so a fix can ship without changing the rules of games already in progress.",
        },
        {
          title: "One machine, memory first, SQLite for recovery",
          body: "Live game state needs a long-running process, not serverless functions. Keeping it on one machine made SQLite enough, and the choice is easy to revisit if the game outgrows a single server.",
        },
        {
          title: "AI builds the UI, never the rules",
          body: "The UI was first planned for an AI UI builder, then built in the repository with an AI coding assistant instead. Either way, the UI only renders the server's view: even whether the Play button is enabled is decided by the engine.",
        },
      ],
      challenges:
        "The rules kept surprising me. In a two-player game, a player could declare Kadi with a King and win on the King's extra turn before the opponent could respond, so the spec now requires a declaration to survive another player's turn. Penalty rules changed four times in four days as play-testing exposed forced pickups that should have been passable. Load was the other challenge: a local load test showed the hardest bots' search blocking the server for up to 2.5 seconds at 40 tables, so bot thinking moved to a pool of worker threads, falling back to a simpler move if a worker is slow. After that, 600 simulated players across 200 tables ran without errors. A flaky four-player browser test also turned out to be a real bug: speech bubbles on edge seats widened the page on phones and pushed the suit picker off screen.",
      // TODO: rewrite in my own words.
      lessons:
        "Writing the rules down before writing code was the most valuable step. Most of the difficulty in a card game is in how rules interact, and settling each ambiguity as a numbered decision gave the code exactly one answer to implement. Keeping the engine pure, with no UI or network code, is what made it testable: randomised tests can play whole games and check rule interactions that hand-written tests would miss. The trade-off was pace. Nothing was playable while the engine was being built, and variants like penalty stacking had to wait so the core game could be correct first.",
      media: [],
      status:
        "Live and playable at kadi-ke.fly.dev, deployed automatically from main. 357 unit and integration tests and 4 end-to-end browser tests run in CI. Player accounts, profiles, streaks and a leaderboard are built but not switched on yet, because SMS sign-in is still in test mode. Voice chat needs a relay server to work reliably on mobile data.",
      architectureDiagram: {
        caption:
          "Kadi's architecture: browsers send intents over Socket.IO to an authoritative server, which validates every move with a pure rules engine and saves each change to SQLite.",
        layers: [
          {
            label: "Client",
            link: "intents ↓ · per-player views ↑ (Socket.IO)",
            nodes: [
              { name: "Browser UI", detail: "Next.js and React. Renders views only", state: "built" },
              { name: "Voice chat", detail: "WebRTC, browser to browser", state: "in-progress" },
            ],
          },
          {
            label: "Server",
            link: "applyAction(state, action, rng)",
            nodes: [
              { name: "Authoritative game server", detail: "Rooms, turns, timers, reconnection", state: "built" },
              { name: "Bot worker pool", detail: "Bot search off the main thread", state: "built" },
              { name: "Accounts", detail: "Sign-in, profiles, leaderboard", state: "in-progress" },
            ],
          },
          {
            label: "Core & persistence",
            nodes: [
              { name: "Rules engine", detail: "Pure, deterministic TypeScript. No UI or network", state: "built" },
              { name: "SQLite", detail: "Every room change saved; reloaded on restart", state: "built" },
            ],
          },
        ],
      },
      milestones: [
        { label: "M0 · Foundation", detail: "Engine consolidated; tests, type checks and lint run from the root", state: "built" },
        { label: "M1 · Rule decisions", detail: "Rules spec v2.0; no open rule questions", state: "built" },
        { label: "M2 · Engine completion", detail: "Rules v2, seeded randomness and per-player views", state: "built" },
        { label: "M3 · Shared contracts", detail: "Typed socket events and payload parsers", state: "built" },
        { label: "M4 · Database", detail: "SQLite on a Fly volume", state: "built" },
        { label: "M5 · Rooms", detail: "Guest sessions, room codes, readiness", state: "built" },
        { label: "M6 · Game loop", detail: "Idempotent, versioned actions over Socket.IO", state: "built" },
        { label: "M7 · Resilience", detail: "Reconnection, 30-second grace, restart recovery", state: "built" },
        { label: "M8 · Multiplayer E2E", detail: "2, 3 and 4 players tested end to end in CI", state: "built" },
        { label: "M9 · Launch readiness", detail: "Limits, logs, crash reports, link previews, home-screen app, privacy and terms", state: "built" },
        { label: "M10 · Player accounts", detail: "Sign-in, profiles, streaks, leaderboard; waiting on SMS keys", state: "in-progress" },
      ],
    },
  },

  // ─────────────────────────────────────────────────────────── AI EXPLAINER
  {
    slug: "ai-explainer",
    name: "AI Explainer",
    category: "Applied AI / Education",
    summary:
      "An experiment in using AI to explain complex topics clearly, at the level the learner needs.",
    status: "experimental",
    visibility: "private",
    order: 3,
    visual: "explainer",
    // No verified implementation yet, so no case study page is generated.
    caseStudyState: "none",
    stack: [],
    features: [
      { label: "Plain-language explanations of complex topics", state: "experimental" },
      { label: "AI-assisted content generation", state: "experimental" },
      { label: "Accessible, learner-friendly interface", state: "planned" },
    ],
    links: {},
    caseStudy: {
      overview:
        "An exploration of how AI can make information more accessible by explaining difficult subjects in simple, well-structured terms.",
      problem:
        "Good explanations depend on what the learner already knows. Most material is written for a single audience, so beginners find it too dense and experts find it too shallow.",
      targetUsers: pending("Who the explanations are for"),
      solution: pending("Describe what you have built or prototyped, and how it works"),
      role: pending("Your role"),
      architecture: pending("Stack, model provider and how prompts and outputs are handled"),
      technologyChoices: [pending("Stack and model provider, and why")],
      decisions: [pending("Key decisions, e.g. how explanations are kept accurate")],
      challenges: pending("Challenges, e.g. accuracy, hallucination and evaluating explanation quality"),
      lessons: pending("Trade-offs and lessons learned"),
      media: [],
      status: "Experimental. No implementation has been verified for this portfolio yet.",
    },
  },

  // ──────────────────────────────────────────────────── 4U2 INC MARKETPLACE
  {
    slug: "4u2-marketplace",
    name: "4U2 Inc Marketplace",
    category: "E-commerce / Marketplace",
    summary:
      "A full-stack listings marketplace with seller accounts, moderation, enquiries and subscription billing, being hardened for public launch.",
    status: "pre-launch",
    visibility: "private",
    order: 4,
    visual: "marketplace",
    // No further detail is added until then.
    caseStudyState: "incomplete",
    stack: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Better Auth",
      "Stripe",
      "AWS S3",
      "Upstash Redis",
      "Resend",
      "Tailwind CSS",
      "Vitest",
      "Playwright",
    ],
    features: [
      { label: "Registration, login, password reset and email verification", state: "built" },
      { label: "Seller listings with image uploads", state: "built" },
      { label: "Admin listing moderation and abuse reports", state: "built" },
      { label: "Buyer enquiries with spam protection and seller emails", state: "built" },
      { label: "Seller dashboard with enquiry inbox and analytics", state: "built" },
      { label: "Weighted listing search", state: "built" },
      { label: "Marketplace packages and subscription billing", state: "in-progress" },
      { label: "Paid featured-listing upgrades", state: "planned" },
    ],
    links: {},
    caseStudy: {
      overview:
        "A marketplace where sellers list items and buyers send enquiries, with package plans and subscriptions for sellers. It is built as a production system, with moderation, abuse handling, billing and observability, not as a demo.",
      problem: pending("Who the marketplace serves and what gap it fills"),
      targetUsers: pending("Who buys and sells on the marketplace"),
      solution:
        "A Next.js application with a relational data model covering sellers, categories with custom attributes, listings, enquiries, reports, package plans, subscriptions and billing events, plus admin tools for moderation and triage.",
      role: pending("Your role on the project"),
      architecture:
        "Next.js App Router with TypeScript on PostgreSQL via Prisma. Authentication uses Better Auth. Images upload to S3 with validated types, sizes and object keys. Upstash Redis provides rate limiting and caching for expensive public queries. Resend sends transactional email, and Stripe handles billing through webhook events. Forms are validated with React Hook Form and Zod, and data fetching uses TanStack Query. Tested with Vitest and Playwright.",
      technologyChoices: [
        { name: "Next.js", reason: "Pages, API routes and server rendering in one TypeScript codebase." },
        { name: "PostgreSQL + Prisma", reason: "A relational model for sellers, listings, enquiries and billing, with typed queries." },
        { name: "Upstash Redis", reason: "Rate limits and caches shared across serverless instances." },
        { name: "AWS S3", reason: "Object storage for listing images, kept out of the database." },
        { name: "Stripe", reason: "Subscription billing for seller packages, driven by webhook events." },
        { name: "Resend", reason: "Transactional email such as enquiry notifications to sellers." },
        pending("Why Better Auth was chosen for authentication"),
      ],
      decisions: [
        {
          title: "Rate limiting backed by Redis",
          body: "Authentication endpoints, enquiries and abuse reports are rate limited with Redis counters, so limits hold across serverless instances instead of resetting for each instance.",
        },
        {
          title: "Explicit CSRF and security review",
          body: "Every endpoint that changes data was reviewed for CSRF, security headers are set centrally, and production database connections must verify certificates (sslmode=verify-full).",
        },
        {
          title: "Idempotent billing webhooks",
          body: "Each incoming billing event is recorded with a unique constraint on provider and event ID, so a webhook delivered twice is processed only once. The same table doubles as an audit trail.",
        },
        {
          title: "A launch checklist sorted by risk",
          body: "Launch work is tracked as P0, P1 and P2, so items that are critical for safety are finished before new features.",
        },
      ],
      challenges: pending("Real challenges, e.g. moderation design, billing edge cases or spam"),
      lessons: pending("Trade-offs and lessons learned"),
      media: [],
      status:
        "Pre-launch. Core marketplace, moderation, enquiry and security work is complete. Billing go-live and paid featured listings remain, and the site is not yet open to the public.",
    },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
/** Projects that get a case study page. */
export const caseStudyProjects = () => projects.filter((p) => p.caseStudyState !== "none");
export const sortedProjects = () => [...projects].sort((a, b) => a.order - b.order);
