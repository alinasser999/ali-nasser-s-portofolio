import type { IconName } from "@/components/ui/Icon";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  category: string;
  year: string;
  role: string;
  tagline: string;
  description: string;
  overview: string;
  tech: string[];
  features: string[];
  metrics: ProjectMetric[];
  glyph: IconName;

  /** CSS background for the case-study modal hero. */
  gradient: string;
  links: { demo?: string; code?: string };
  image?: string;
}

export const projects: Project[] = [
  {
    id: "eternal-egypt",
    index: "01",
    title: "Eternal Egypt",
    category: "Interactive · WebGL",
    year: "2026",
    role: "Creative Developer",
    tagline: "A cinematic, immersive web experience exploring the Giza Necropolis and its millennia of history.",
    description:
      "An interactive digital expedition through the UNESCO World Heritage sites of Memphis. Featuring cinematic video backgrounds, scroll-tied storytelling, and a curated interactive map of the pyramids.",
    overview:
      "Eternal Egypt is a premium web experience built to showcase the majesty of the Giza Plateau. It blends cinematic video headers, typography-driven editorial design, and smooth scroll animations. The project guides users through five major sites—including the Pyramids of Khufu, Khafre, and Menkaure, the Great Sphinx, and the Grand Egyptian Museum—using an interactive map and rich storytelling components. Built with Next.js and Tailwind CSS.",
    tech: ["Next.js", "React", "Tailwind CSS", "Framer Motion", "WebGL"],
    features: [
      "Cinematic video hero & immersive audio",
      "Interactive 2D/3D map of the Giza Plateau",
      "Scroll-tied editorial animations",
      "Fully responsive, mobile-first design",
    ],
    metrics: [
      { label: "Major Sites", value: "5" },
      { label: "Years History", value: "4500+" },
      { label: "Artifacts", value: "100k+" },
    ],
    glyph: "mapPin",
    gradient:
      "radial-gradient(120% 120% at 50% 30%, rgba(200,139,45,0.25), transparent 55%), radial-gradient(100% 100% at 80% 20%, rgba(195,169,134,0.15), transparent 60%), linear-gradient(160deg, #181512, #0c0a08)",
    links: { demo: "https://eternalegypt-kappa.vercel.app" },
    image: "/projects/eternalegypt-hero.png",
  },
  {
    id: "cloudleak",
    index: "02",
    title: "CloudLeak",
    category: "FinOps · SaaS",
    year: "2026",
    role: "Full-Stack Engineer",
    tagline: "An AWS cloud cost optimization tool that finds waste and generates Terraform fixes.",
    description:
      "A complete automated FinOps platform that connects securely to AWS, flags idle resources, and delivers actionable, copy-paste Terraform diffs to eliminate waste.",
    overview:
      "CloudLeak is designed to stop AWS cash burn. Built with Next.js and Terraform, it scans accounts across regions to find idle EC2s, unattached EBS volumes, and redundant snapshots. Instead of vague recommendations, it provides ready-to-deploy Terraform diffs and tracks projected versus implemented savings over time. It operates entirely on read-only cross-account IAM roles, enforcing a zero-access-keys security model.",
    tech: ["Next.js", "TypeScript", "AWS", "Terraform", "Tailwind CSS"],
    features: [
      "Terraform-aware actionable fixes",
      "Zero-access-keys secure read-only roles",
      "Multi-account and multi-region scanning",
      "Projected savings tracking over time",
    ],
    metrics: [
      { label: "Cloud platform", value: "AWS" },
      { label: "IaC remediation", value: "Terraform" },
      { label: "Security", value: "Read-only" },
    ],
    glyph: "cloud",
    gradient:
      "radial-gradient(120% 120% at 75% 25%, rgba(126,152,184,0.30), transparent 55%), radial-gradient(100% 100% at 20% 35%, rgba(255,255,255,0.05), transparent 60%), linear-gradient(170deg, #16171a, #0b0c0e)",
    links: { demo: "https://cloudleak.vercel.app" },
    image: "/projects/cloudleak-hero.png",
  },
  {
    id: "vire",
    index: "03",
    title: "Vire",
    category: "E-commerce · Shopify",
    year: "2026",
    role: "Shopify · Theme Dev",
    tagline: "A streetwear storefront with an editorial, almost-cinematic Shopify theme.",
    description:
      "A custom Shopify storefront for an Egyptian streetwear brand — a heavily customised Dawn theme with an editorial, minimalist aesthetic, typing-effect intro, and a custom cursor.",
    overview:
      "Vire is a premium streetwear storefront built on a deeply customised Shopify Dawn theme. The homepage is a hand-built monolithic section — typing-effect intro, custom cursor, dark hero, countdown, collections, testimonials, and Instagram — with content wired through theme settings for editability. Editorial uppercase display type and a single-column layout give it a brand-led, fashion-magazine feel.",
    tech: ["Shopify", "Liquid", "Dawn", "Custom CSS/JS", "JSON templates"],
    features: [
      "Custom Dawn 15.4.1 theme",
      "Typing-effect intro + custom cursor",
      "Editorial single-column homepage",
      "Content editable via theme settings",
    ],
    metrics: [
      { label: "Custom theme", value: "Shopify" },
      { label: "EGP storefront", value: "Live" },
      { label: "Brand-led UI", value: "Editorial" },
    ],
    glyph: "palette",
    gradient:
      "radial-gradient(120% 120% at 25% 20%, rgba(126,152,184,0.30), transparent 55%), radial-gradient(90% 90% at 80% 30%, rgba(255,255,255,0.06), transparent 60%), linear-gradient(160deg, #131418, #0a0a0c)",
    links: { demo: "https://vire-8968.myshopify.com" },
    image: "/projects/vire-hero.png",
  },
  {
    id: "lumina",
    index: "04",
    title: "Lumina",
    category: "Agency · Web",
    year: "2026",
    role: "Frontend · Motion",
    tagline: "A cinematic one-page site for a Cairo luxury events & marketing agency.",
    description:
      "A premium single-page website for a luxury events and marketing agency — gold particle hero, smooth-scroll chapters, and editorial motion throughout.",
    overview:
      "Lumina is a luxury events & marketing agency site built for impact: a gold particle hero (tsParticles), Lenis smooth scrolling with a chapter rail and scroll-tied parallax imagery, Framer Motion micro-interactions, and a cinematic dark section that breaks the warm editorial palette. Shipped to production on Vercel.",
    tech: ["React", "Vite", "Tailwind", "Framer Motion", "tsParticles", "Lenis"],
    features: [
      "Gold particle hero field",
      "Lenis smooth scroll + chapter rail",
      "Scroll-tied parallax imagery",
      "Deployed on Vercel",
    ],
    metrics: [
      { label: "Deployed on Vercel", value: "Live" },
      { label: "Editorial scroll", value: "1-page" },
      { label: "Particles + Framer", value: "Motion" },
    ],
    glyph: "sparkles",
    gradient:
      "radial-gradient(120% 120% at 30% 18%, rgba(126,152,184,0.34), transparent 55%), radial-gradient(100% 100% at 78% 35%, rgba(231,216,190,0.10), transparent 60%), linear-gradient(165deg, #16171a, #0b0c0e)",
    links: { demo: "https://lumina-managment.vercel.app" },
    image: "/projects/lumina-hero.png",
  },
  {
    id: "fovic-crm",
    index: "05",
    title: "Fovic CRM",
    category: "Real Estate · CRM",
    year: "2025",
    role: "Full-Stack Engineer",
    tagline:
      "An end-to-end CRM that runs an Egyptian real-estate brokerage — from inventory to deals to the team that closes them.",
    description:
      "A complete real-estate CRM for the Egyptian market: dashboard, property inventory, deal pipeline, tasks, reports, and an admin-managed team — built end to end.",
    overview:
      "Fovic is a full brokerage operating system. Agents move leads through a deal pipeline, manage property inventory, track tasks and a calendar, and read live reports; admins run the whole thing — inviting employees by email (no open signup), assigning roles, and configuring the workspace. The backend is an Express API on Supabase with row-level security enforcing per-organisation access, and the frontend spans dashboard, workspace, inventory, deals, reports, and admin in one cohesive product.",
    tech: ["Express", "Supabase", "PostgreSQL", "React", "REST APIs"],
    features: [
      "Property inventory management",
      "Deal pipeline with tasks & calendar",
      "Live reporting dashboard",
      "Admin team management (invite-only auth)",
    ],
    metrics: [
      { label: "Backend + Frontend", value: "Full-stack" },
      { label: "Milestones shipped", value: "9+" },
      { label: "Admin-managed auth", value: "Invite-only" },
    ],
    glyph: "barChart",
    gradient:
      "radial-gradient(120% 120% at 20% 15%, rgba(126,152,184,0.38), transparent 55%), radial-gradient(90% 90% at 85% 25%, rgba(126,152,184,0.16), transparent 60%), linear-gradient(160deg, #15171b, #0b0c0e)",
    links: {},
  },
  {
    id: "radd",
    index: "06",
    title: "Radd",
    category: "AI · SaaS",
    year: "2025",
    role: "Full-Stack · AI",
    tagline:
      "One AI-powered inbox for Egyptian SMBs — WhatsApp, Instagram, and Messenger, answered intelligently.",
    description:
      "An AI messaging CRM that unifies WhatsApp, Instagram, and Messenger into a single inbox, with Gemini-drafted replies, lead management, and an Arabic-first interface.",
    overview:
      "Radd gives small businesses one shared inbox across WhatsApp, Instagram DMs, and Messenger. Conversations become leads with statuses and tags; bulk actions, media attachments, and per-organisation channel providers (including a no-Meta WhatsApp path) keep operators fast. Gemini drafts context-aware replies in Arabic and English. Built on Next.js and Supabase with row-level security scoping every query to its organisation.",
    tech: ["Next.js", "Supabase", "Gemini", "TypeScript", "PostgreSQL"],
    features: [
      "Unified WhatsApp · Instagram · Messenger inbox",
      "Gemini-powered reply drafting",
      "Lead statuses, tags & bulk actions",
      "Arabic-first, multi-org with RLS",
    ],
    metrics: [
      { label: "WhatsApp · IG · Messenger", value: "3 channels" },
      { label: "Gemini replies", value: "AI" },
      { label: "Bilingual UI", value: "AR-first" },
    ],
    glyph: "brainCircuit",
    gradient:
      "radial-gradient(120% 120% at 80% 12%, rgba(126,152,184,0.40), transparent 55%), radial-gradient(90% 90% at 12% 30%, rgba(126,152,184,0.16), transparent 60%), linear-gradient(150deg, #14161a, #0b0c0e)",
    links: {},
  }
];
