import type { IconName } from "@/components/ui/Icon";

export interface TimelineEntry {
  year: string; // approximate — edit freely
  title: string;
  org: string;
  tag: string;
  icon: IconName;
  description: string;
  /** Evocative chapter name for the cinematic desktop journey. */
  chapter?: string;
  /** One-line transformation framing shown under the chapter title. */
  phase?: string;
  /** Giant background token on the desktop journey. Defaults to `year`;
   *  override where consecutive chapters share a year so the backdrop
   *  keeps transforming through the climax instead of repeating "2026". */
  glyph?: string;
  /** Path to a certificate image (in /public). Shows a "View certificate"
   *  affordance that opens it in a lightbox. */
  certificate?: string;
}

/* Years are indicative of the journey order — adjust to your record. */
export const timeline: TimelineEntry[] = [
  {
    year: "2022",
    title: "B.Sc. Computer Science",
    org: "El Shorouk Academy",
    tag: "Education",
    icon: "graduation",
    chapter: "Foundation",
    phase: "Where it began",
    description:
      "The foundation — algorithms, data structures, and software engineering principles that anchor everything I build.",
  },
  {
    year: "2023",
    title: "AI Training",
    org: "IMPACT × BUE",
    tag: "Artificial Intelligence",
    icon: "brain",
    chapter: "First Intelligence",
    phase: "Exploration",
    description:
      "Hands-on machine-learning fundamentals: data pipelines, model training, and applied neural networks.",
  },
  {
    year: "2024",
    title: "Frontend Development",
    org: "SEF",
    tag: "Software",
    icon: "code",
    chapter: "Interface Craft",
    phase: "Specialization",
    certificate: "/certificates/sef-frontend.png",
    description:
      "Modern web engineering — responsive interfaces, component architecture, and production frontends.",
  },
  {
    year: "2025",
    title: "AI Scholarship",
    org: "Huawei × NTI",
    tag: "Artificial Intelligence",
    icon: "brainCircuit",
    chapter: "Applied AI",
    phase: "Growth",
    certificate: "/certificates/nti-huawei-ai.png",
    description:
      "Advanced AI track — deepening model design, evaluation, and real-world intelligent systems.",
  },
  {
    year: "2026",
    title: "Cloud Scholarship",
    org: "Creativa × NTI",
    tag: "Cloud Computing",
    icon: "cloud",
    chapter: "Cloud Architecture",
    phase: "Mastery",
    certificate: "/certificates/digital-egypt-cloud.jpg",
    description:
      "Cloud architecture and deployment on AWS — provisioning, scaling, and running services in the cloud.",
  },
  {
    year: "2026",
    title: "Soft Skills Training",
    org: "NTI",
    tag: "Professional Development",
    icon: "users",
    chapter: "The Human Layer",
    phase: "Refinement",
    glyph: "HUMAN",
    certificate: "/certificates/digital-egypt-cloud.jpg",
    description:
      "Communication, teamwork, and professional effectiveness — the human side of engineering.",
  },
  {
    year: "2026",
    title: "Graduation & Beyond",
    org: "Expected",
    tag: "Next",
    icon: "sparkles",
    chapter: "Horizon",
    phase: "The future",
    glyph: "NEXT",
    description:
      "Carrying it all forward — into AWS cloud engineering, AI-powered systems, and software that makes a measurable difference.",
  },
];
