export type StatTile = { label: string; value: string };

export type HardProblem = {
  problem: string;
  approach: string;
  outcome: string;
};

export type ArchFlow = {
  label: string;
  nodes: string[];
};

export type CaseStudy = {
  slug: string;
  /** Sequence marker — real chronological order of the work. */
  index: string;
  name: string;
  role: string;
  /** One-line "what it is". */
  tagline: string;
  period: string;
  liveUrl?: string;
  /** True when the client/product can't be named. */
  confidential?: boolean;
  /** Honest framing line shown under the header (e.g. pre-launch scope note). */
  note?: string;
  /** Short blurb for the home-page Selected Work card. */
  cardBlurb: string;
  /** ≤4 key techs shown on the card. */
  keyTech: string[];
  /** Cover image for the card. undefined → typographic/diagram treatment. */
  cover?: string;

  // ---- /work/[slug] detail blocks ----
  glance: StatTile[];
  owned: string[];
  architecture: {
    summary: string;
    flows: ArchFlow[];
    /** conceptual = reconstructed from the stack, not the live repo. */
    conceptual?: boolean;
  };
  hardProblems: HardProblem[];
  /** Gallery entries render as images; a `.mp4`/`.webm` path renders as video. */
  gallery?: string[];
  /** Deep narrative (architecture/hardProblems) is draft pending confirmation. */
  draft?: boolean;
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "mintix",
    index: "01",
    name: "Mintix",
    role: "Founding Engineer",
    tagline:
      "Web3 event-ticketing platform — six web apps, a React Native scanner, and a pipeline that mints every ticket as a Solana NFT.",
    period: "Dec 2024 – Jan 2026",
    liveUrl: "https://mintixapp.com",
    note: "I was the founding engineer and wrote most of the platform — the six web apps, the API, the data layer, and the on-chain minting. It was still on Solana devnet and pre-launch when I moved on, so this is a scope-and-craft story, not a traffic one.",
    cardBlurb:
      "Built the core of a Web3 ticketing platform — six Next.js apps, a versioned API, and a React Native scanner — turning each ticket into a compressed Solana NFT, with Stripe payments and Seats.io seat maps.",
    keyTech: ["Next.js", "Solana", "Stripe", "React Native"],
    cover: "/images/work/mintix-home.png",
    glance: [
      { label: "Role", value: "Founding Engineer" },
      { label: "Surfaces", value: "6 web apps + RN scanner" },
      { label: "Ticket types", value: "5 — single, season, flex, bundle, group" },
      { label: "Integrations", value: "Stripe · Solana · Seats.io · Web3Auth +" },
    ],
    owned: [
      "Marketing landing site (Next.js).",
      "User web app — event discovery, checkout, and NFT ticket management (Next.js).",
      "Organizer dashboard — events, tickets, orders, and analytics (Next.js).",
      "Admin dashboard — organizers, policies, and platform oversight (Next.js).",
      "Box-office POS with Stripe Terminal for in-person sales and door redemption (Next.js).",
      "Backend API — versioned REST, Stripe and Seats.io webhooks, Web3Auth JWT, and Redis rate limiting.",
      "React Native (Expo) scanner app for validating tickets at the door.",
      "Shared data layer in an Nx monorepo — Drizzle schema on PlanetScale, Zod validators, and service integrations.",
      "On-chain minting pipeline — compressed Solana NFTs (Metaplex) run as Trigger.dev background jobs.",
    ],
    architecture: {
      conceptual: false,
      summary:
        "Two flows carry the product. A set of Next.js apps and a React Native scanner share one versioned API in an Nx monorepo, over Drizzle on PlanetScale with Upstash Redis. When Stripe confirms a payment, a Trigger.dev job mints the ticket as a compressed Solana NFT off the critical path, and a scheduled sweep retries any mint that hasn't settled.",
      flows: [
        {
          label: "Product",
          nodes: ["6 Next.js apps + RN scanner", "API v1", "PlanetScale + Redis"],
        },
        {
          label: "Minting",
          nodes: [
            "Stripe payment",
            "Trigger.dev mint job",
            "Solana / Metaplex cNFT",
            "Scheduled retry sweep",
          ],
        },
      ],
    },
    hardProblems: [
      {
        problem:
          "A card payment and an on-chain mint are two systems that each fail on their own.",
        approach:
          "Stripe confirms synchronously; a Trigger.dev background job mints the NFT off the checkout path, and a scheduled sweep re-checks the mint records and retries anything stuck pending.",
        outcome: "Checkout never waits on the chain, and mints reconcile themselves.",
      },
      {
        problem:
          "The platform sells five different ticket products — single, season, flex, bundle, and group — and season tickets take a deposit now and the balance later.",
        approach:
          "Modeled each as its own order, payment, and status flow in Drizzle, including the season deposit and remaining-balance checkouts, instead of forcing one ticket shape.",
        outcome: "Organizers sell five genuinely different products through one system.",
      },
      {
        problem: "Minting a sold-out venue as ordinary NFTs would cost a fortune.",
        approach:
          "Used compressed NFTs (Metaplex Bubblegum) over merkle trees and candy machines, so thousands of tickets mint for a fraction of a normal mint.",
        outcome: "A full house doesn't mean a full-price mint bill.",
      },
      {
        problem:
          "Seat availability has to stay correct across the user app, the box office, and the organizer's map.",
        approach:
          "Treated Seats.io as the source of truth for layout and holds, syncing availability into our own state through webhooks.",
        outcome: "No seat sold twice across surfaces.",
      },
      {
        problem: "One product, many clients — six web apps and a React Native scanner.",
        approach:
          "Kept schema, validators, services, and business logic in shared Nx packages, so every client consumes the same v1 API contract.",
        outcome: "A feature ships once and behaves the same on web and native.",
      },
    ],
    gallery: [
      "/images/work/mintix-events.png",
      "/images/work/mintix-ticket-types.png",
      "/videos/work/mintix-tickets.mp4",
      "/images/work/mintix-dashboard-performance.png",
      "/images/work/mintix-dashboard-policies.png",
      "/images/work/mintix-landing.png",
    ],
    draft: false,
  },
  {
    slug: "work-management",
    index: "02",
    name: "Internal Operations Platform",
    role: "Freelance · Full-stack Engineer",
    tagline:
      "A multi-module internal portal for a company's day-to-day operations — projects and tasks, time and leave, sales pipeline, and finance.",
    period: "2026",
    confidential: true,
    note: "Built for a client via freelance; the product and company are confidential, so this is described by its architecture, not its screens. I worked on it as a freelance full-stack engineer, as part of a small team.",
    cardBlurb:
      "Freelance full-stack engineer on a 20+ module internal portal — project and task management, time tracking with Google Calendar sync, a sales pipeline, and finance tooling, over one type-safe monorepo.",
    keyTech: ["Next.js", "Hono", "PostgreSQL", "Drizzle"],
    cover: undefined,
    glance: [
      { label: "Role", value: "Full-stack engineer" },
      { label: "Client", value: "Singapore · confidential" },
      { label: "Scope", value: "20+ modules · web · API" },
      { label: "Team", value: "Small team · freelance" },
    ],
    owned: [
      "Shared backend contract: Drizzle schema, Zod validators, and API types consumed by both the web app and the Hono API.",
      "Core modules end-to-end — project/task management, time tracking, leave management, the leads pipeline, and the dashboard.",
      "Two-way Google Calendar sync (push, pull, and change-watch webhooks) for time entries.",
      "Role- and feature-level access control enforced across every module.",
      "Background job workers (notifications, calendar sync, email) on a Postgres-backed queue.",
      "A large share of the shared React component and hook library used across the app.",
    ],
    architecture: {
      conceptual: true,
      summary:
        "A Turborepo monorepo: a Next.js web app and a Hono API share one set of Drizzle schemas, Zod validators, and types, so a schema change ripples through the whole stack at build time. Long-running work runs off a Postgres-backed job queue, not in the request.",
      flows: [
        {
          label: "Product",
          nodes: ["Next.js web", "Hono API", "PostgreSQL / Drizzle"],
        },
        {
          label: "Auth & access",
          nodes: ["Better Auth (magic link)", "Session", "Per-feature access checks"],
        },
        {
          label: "Background",
          nodes: ["pg-boss queue", "Workers", "Notifications · Calendar sync · Email"],
        },
        {
          label: "Integrations",
          nodes: ["Google Calendar / Drive", "Discord", "AI assistant (MCP)"],
        },
      ],
    },
    hardProblems: [
      {
        problem:
          "Access had to be controlled per feature and per resource across 20+ modules, not just per login.",
        approach:
          "Layered the model: account types (user/admin/fractional), a per-feature grant table (which modules a user can open, and at what level), and per-project roles (manager/team/external). Every mutation authorizes the action, not just the route.",
        outcome:
          "New hires get a sensible default module set, and admins can widen or narrow access without a code change.",
      },
      {
        problem:
          "A web app and an API drifting apart is where most bugs in a system this size come from.",
        approach:
          "Kept the Drizzle schema, Zod validators, and request/response types in shared packages. The API and the web app both import them, so a column rename or a changed payload fails the type-check instead of reaching runtime.",
        outcome:
          "One source of truth for the data model across the monorepo; the build catches contract breaks.",
      },
      {
        problem:
          "Time entries had to stay consistent with each user's Google Calendar in both directions.",
        approach:
          "Built a two-way sync — push local entries out, pull remote changes in, and subscribe to Google's change-watch webhooks — with explicit timezone handling so an event doesn't drift by an hour.",
        outcome:
          "Edits made in either place converge, and the sync runs in the background rather than blocking the user.",
      },
      {
        problem:
          "Slow work (emails, calendar sync, notifications) can't sit inside the HTTP request.",
        approach:
          "Moved it to a Postgres-backed job queue (pg-boss) with dedicated workers and de-duplication, so the API responds fast and the heavy work retries on its own.",
        outcome:
          "Requests stay responsive; background failures retry instead of surfacing as user-facing errors.",
      },
    ],
    draft: false,
  },
];

export const getCaseStudy = (slug: string) =>
  CASE_STUDIES.find((c) => c.slug === slug);
