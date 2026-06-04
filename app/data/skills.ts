import type { IconName } from "@/components/ui/Icon";

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface ExpertiseCard {
  title: string;
  icon: IconName;
  blurb: string;
  /** flat pill list — used when `groups` is absent */
  items?: string[];
  /** grouped pill lists — proves breadth on the feature card */
  groups?: SkillGroup[];
  /** explicit column span on the 6-col lg grid (2 | 3 | 4) */
  span?: 2 | 3 | 4;
  /** extra visual emphasis (larger padding, hover glow) */
  feature?: boolean;
}

export const expertise: ExpertiseCard[] = [
  {
    title: "AWS Cloud Engineering",
    icon: "cloud",
    blurb:
      "Real workloads on AWS — provisioned, secured, and shipped as infrastructure-as-code. Not console clicking: repeatable, version-controlled cloud.",
    span: 4,
    feature: true,
    groups: [
      { label: "Compute", items: ["EC2", "Lambda", "Elastic Beanstalk"] },
      { label: "Storage & Data", items: ["S3", "RDS", "DynamoDB"] },
      { label: "Delivery & Network", items: ["CloudFront", "Route 53", "API Gateway"] },
      { label: "Access & IaC", items: ["IAM", "CloudWatch", "Terraform"] },
    ],
  },
  {
    title: "AI & Machine Learning",
    icon: "brainCircuit",
    blurb:
      "Models that turn raw data into decisions — and AI woven into products as a first-class capability, accelerated end to end with Claude.",
    span: 2,
    items: ["Python", "Neural Networks", "Model Training", "Claude", "Colab"],
  },
  {
    title: "Backend & APIs",
    icon: "workflow",
    blurb:
      "The engine room — typed APIs, auth, and data models, plus the integrations that make a system actually work in production.",
    span: 3,
    items: ["Node.js", "Express", "C#", "REST APIs", "PostgreSQL", "Supabase"],
  },
  {
    title: "Frontend & Interfaces",
    icon: "atom",
    blurb:
      "Interfaces with intent — responsive, animated, accessible. From component architecture down to the last 5% of polish.",
    span: 3,
    items: ["React", "Next.js", "TypeScript", "Tailwind", "Framer Motion"],
  },
];

export interface TechItem {
  name: string;
  icon: IconName;
}

export const techStack: TechItem[] = [
  { name: "Python", icon: "code2" },
  { name: "TypeScript", icon: "braces" },
  { name: "React", icon: "atom" },
  { name: "Next.js", icon: "globe" },
  { name: "Node.js", icon: "cpu" },
  { name: "Tailwind", icon: "palette" },
  { name: "Supabase", icon: "network" },
  { name: "PostgreSQL", icon: "barChart" },
  { name: "AWS", icon: "cloud" },
  { name: "Terraform", icon: "workflow" },
  { name: "Claude", icon: "brain" },
  { name: "GitHub", icon: "github" },
  { name: "C#", icon: "hash" },
];

export interface SoftSkill {
  title: string;
  icon: IconName;
  blurb: string;
}

export const softSkills: SoftSkill[] = [
  {
    title: "Bias to Shipping",
    icon: "send",
    blurb:
      "I'd rather ship something real and refine it than polish a plan — working software teaches faster than any spec.",
  },
  {
    title: "End-to-End Ownership",
    icon: "workflow",
    blurb:
      "I take a problem from the database to the deploy button, and I own what breaks — not just what demos well.",
  },
  {
    title: "Clear Communication",
    icon: "users",
    blurb:
      "Async or in a room: shared context, honest status, no surprises. The hard part of engineering is rarely the code.",
  },
  {
    title: "AI as Leverage",
    icon: "brainCircuit",
    blurb:
      "I treat AI as a force-multiplier — I make the architecture calls, it accelerates the execution. Judgment stays mine.",
  },
];

export interface Interest {
  label: string;
  icon: IconName;
}

export const interests: Interest[] = [
  { label: "Generative AI", icon: "brainCircuit" },
  { label: "Cloud Architecture", icon: "cloud" },
  { label: "Web & Motion", icon: "sparkles" },
  { label: "App Development", icon: "phone" },
  { label: "Automation", icon: "workflow" },
  { label: "Systems Design", icon: "network" },
];
