/* ============================================================
   PROFILE — single source of truth for all personal content.
   Edit anything here; the whole site updates.
   ============================================================ */

export const profile = {
  name: "Ali Nasser",
  fullName: "Ali Nasser Ali Kamal Ahmed",
  initials: "A.N",
  roles: ["AWS Cloud Engineer", "Backend Engineer", "AI-Powered Builder"],
  location: "Cairo, Egypt",
  available: true,

  // Downloadable CV — drop the PDF at this path in /public.
  cv: "/Ali-Nasser-CV.pdf",

  // ↓↓↓ EDIT YOUR CONTACT DETAILS HERE ↓↓↓
  email: "alin45962@gmail.com",
  phone: "+201100216538",
  socials: {
    github: "https://github.com/alinasser999",
    linkedin: "https://www.linkedin.com/in/ali-nasser-cs/",
  },

  hero: {
    headline: ["ALI", "NASSER"],
    // Primary positioning statement (replaces the old tagline visually).
    positioning:
      "I architect and ship complete systems on AWS — leveraging AI to compress build time without compromising engineering quality.",
    // Rotating identity — cycles every 3.5s in the hero. Edit freely.
    rotatingRoles: [
      "AWS Cloud Engineer",
      "Backend Engineer",
      "AI-Powered Builder",
      "Systems Architect",
      "Full-Stack Developer",
    ],
    // Tech identity. On desktop these label the architecture nodes; on mobile
    // they render as an inline glass-badge row. Order = visual priority.
    techNodes: [
      "AWS",
      "Cloud Infrastructure",
      "Backend",
      "AI Integration",
      "Automation",
    ],
    // In-hero credibility metrics.
    metrics: [
      { value: "AWS", label: "Cloud Infrastructure" },
      { value: "AI", label: "Force-Multiplied Dev" },
      { value: "Complete", label: "System Builder" },
    ],
    // Kept for backwards-compat (other sections / metadata may read these).
    tagline: "Architecting AWS-powered systems, accelerated by AI.",
    subtext:
      "Computer Science student shipping complete systems on AWS — cloud infrastructure, backend, and AI integration, built faster with Claude.",
  },

  about: {
    title: "WHO I AM",
    lead: "I architect and ship complete systems — frontend to AWS cloud — and I lean on AI to move at the pace of a team, not a student.",
    paragraphs: [
      "My world is the whole stack of building: machine-learning models that turn data into decisions, typed backends and APIs that hold up under load, and the AWS infrastructure that carries them to production. I care about the entire system — not just the part that demos well.",
      "I learn by shipping. Scholarships and trainings — AI with IMPACT and Huawei, cloud with Creativa, frontend with SEF — gave me the fundamentals; real builds gave me the scars: a full CRM, marketing platforms, and the site you're reading right now. I treat AI as a force-multiplier — I own the architecture, Claude helps me execute it faster.",
    ],
    // Live "Currently" panel — concrete, personal status (not vanity stats).
    status: "Available for work",
    currently: [
      { k: "Studying", v: "Computer Science · El Shorouk Academy" },
      { k: "Cloud Scholarship", v: "Creativa × NTI — Cloud Services" },
      { k: "AI Scholarship", v: "Huawei × NTI — Advanced AI track" },
      { k: "Building", v: "AWS & AI-integrated systems" },
      { k: "Open to", v: "Graduate & junior engineering roles" },
    ],
    snapshot: [
      { value: "2026", label: "Expected graduation" },
      { value: "5", label: "Scholarships & trainings" },
    ],
  },

  stats: [
    { value: "2026", label: "Expected Graduation" },
    { value: "4+", label: "Professional Trainings" },
    { value: "5+", label: "Core Technologies" },
    { value: "100%", label: "Continuous Learning" },
  ],

  contact: {
    headline: ["Let's Build", "Something Amazing"],
    blurb:
      "Have a project, a role, or an idea worth exploring? I'm open to opportunities in AI, software, and cloud. Let's talk.",
  },
} as const;

export type Profile = typeof profile;
