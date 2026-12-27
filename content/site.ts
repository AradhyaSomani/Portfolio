/**
 * Everything about you lives in this file. Projects are in `projects.ts`.
 */

export const site = {
  firstName: "Aradhya",
  lastName: "Somani",
  description:
    "Portfolio of Aradhya Somani: machine learning systems, backends and web apps, tested hard enough to find out where they break.",
  availability: "Open to new projects",
  headline: "I build digital experiences that",
  /** The first ending is the one shown when motion is reduced. */
  headlineEndings: ["feel alive.", "hold up in a bad market.", "spot the broken part.", "never sell a seat twice."],
  intro:
    "I’m a Full-Stack Developer Intern at Eventus Security and an AI and ML student at SRM University. I work across models, backends and interfaces.",
  email: "aradhyasomani30@gmail.com",
  github: "https://github.com/AradhyaSomani",
  linkedin: "https://www.linkedin.com/in/aradhya-somani-604908375/",
};

export const contact = {
  title: "Let’s talk.",
  text: "Hiring, working on something similar, or curious how one of these projects works? Send me an email.",
};

/** Page order and tabs. */
export const nav = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "projects", label: "Projects" },
  { id: "stack", label: "Tech stack" },
  { id: "contact", label: "Contact" },
];

export const about = {
  /** Put a portrait photo (4:5) in /public and write its file name here, such as "photo.jpg". */
  photo: "",
  title: "A little about me",
  paragraphs: [
    "I like systems I can try to break: a trading model in a bad market, a camera that has never seen a defect, a checkout with too many buyers. I decide what counts as success first, then test against a strong simple baseline.",
    "When something doesn’t work, I write that down next to what did. It’s usually the more useful half.",
  ],
  facts: [
    { label: "Studying", value: "BTech in Computer Science Engineering, majoring in AI and ML", note: "SRM University, Chennai. GPA 9.55." },
    { label: "Interning", value: "Full-Stack Developer Intern", note: "Eventus Security" },
  ],
};

export type Job = {
  id: string;
  company: string;
  role: string;
  when: string;
  where: string;
  summary: string;
  areas: { title: string; text: string }[];
  stack: string[];
};

export const jobs: Job[] = [
  {
    id: "eventus",
    company: "Eventus Security",
    role: "Full-Stack Developer Intern",
    when: "September 2026 to now",
    where: "Remote",
    summary:
      "Core engineer on RedArc, a multi-tenant platform for Continuous Threat Exposure Management. It helps many client companies find and rank their security exposures.",
    areas: [
      { title: "Cloud security posture", text: "AWS and Azure onboarding with an AES-256-GCM credential vault and Prowler OCSF ingestion." },
      { title: "Asset management", text: "Assets from connected cloud accounts, mapped as a graph in Neo4j that shows how they relate." },
      { title: "Graph neural network", text: "Integrated the GNN workers into the platform’s Discovery Layer." },
      { title: "Attack paths and scoring", text: "Cloud attack paths and escalation, a findings reranker, and scoring for the Exposure Index." },
      { title: "Discovery Layer", text: "DAST workbench, attack path explorer and agent job endpoints, connected to ZAP scanning workers." },
      { title: "Design system", text: "Brand rollout and component library across 100+ files, with zero axe-core violations against WCAG 2.1 AA. It works fully offline." },
      { title: "Executive dashboard", text: "Risk prioritisation, a threat matrix, cross-filtering, tenant drill-down and a board-ready PDF export." },
      { title: "Platform APIs", text: "Notifications, saved views, service health and server-side paging, with strict isolation between customers." },
    ],
    stack: ["Python", "FastAPI", "Next.js", "React", "TanStack Query", "Prisma", "PostgreSQL", "Neo4j", "Qdrant", "LangGraph"],
  },
  {
    id: "techcora",
    company: "Techcora",
    role: "Software Development Engineer Intern",
    when: "September 2026 to now",
    where: "Chennai, hybrid",
    summary: "Building production-style ERP services at Techcora Corporation (Techvisk), taking each one from the first table to the cloud bill.",
    areas: [
      { title: "End-to-end services", text: "Each service goes from database design to API and web screen, then through load testing and cloud cost planning." },
      { title: "Rules in the database", text: "Business rules are enforced by the database, with append-only ledgers that keep the full history." },
      { title: "Tenant isolation", text: "Tests check that one customer’s data never reaches another." },
    ],
    stack: ["NestJS", "TypeScript", "PostgreSQL", "Angular"],
  },
];

/** Images live in /public/certificates. */
export type Certificate = { name: string; issuer: string; date: string; image: string };

export const awards: { contest: string; certificate: Certificate } = {
  contest: "Techvisk AI Retail ERP Build Contest, 2026",
  certificate: { name: "Winner, AI Retail ERP Build Contest", issuer: "Techvisk", date: "November 2026", image: "certificates/contest.webp" },
};

/** Courses with a public page that confirms them. Awards go in `awards`, not here. */
export const certifications = [
  {
    name: "Python Data Structures",
    issuer: "University of Michigan, on Coursera",
    date: "December 2025",
    verify: "https://coursera.org/verify/FJ6WPJKO7GRE",
  },
  {
    name: "Programming for Everybody (Getting Started with Python)",
    issuer: "University of Michigan, on Coursera",
    date: "July 2025",
    verify: "https://coursera.org/verify/L09JRW4QZKOY",
  },
];

/** Life outside the projects. `art` picks the drawing. This section has no tab. */
export const beyond: { art: "sub" | "pass" | "placards" | "letter"; title: string; role: string; text: string }[] = [
  {
    art: "pass",
    title: "Coding Ninjas 10x SRM",
    role: "Corporate head and organising committee lead",
    text: "I run the corporate side of the campus chapter and lead the committee that organises its events.",
  },
  {
    art: "sub",
    title: "Team SRMAUV",
    role: "Sponsorship and technical directive report manager",
    text: "SRM’s autonomous underwater vehicle team. I handle sponsorship and the technical report.",
  },
  {
    art: "placards",
    title: "Model United Nations",
    role: "Two High Commendations, one Special Mention",
    text: "Six conferences of arguing a position in a room full of people arguing theirs.",
  },
  {
    art: "letter",
    title: "SRM placement team",
    role: "Corporate member",
    text: "Part of the student team that works on campus placements.",
  },
];

/**
 * Projects and jobs that list a skill in their `stack` are linked to it automatically.
 * `used` adds more links, by project or job id. Skills with no link are shown as plain tiles.
 */
export const stack: { group: string; color: string; skills: { name: string; used?: string[] }[] }[] = [
  {
    group: "Languages",
    color: "#ff8a3d",
    skills: [
      { name: "Python" },
      { name: "TypeScript" },
      { name: "JavaScript" },
      { name: "SQL", used: ["fpl", "earnings", "seats", "flash-sale"] },
      { name: "HTML", used: ["fpl", "tech-club-portal"] },
      { name: "CSS", used: ["fpl", "tech-club-portal"] },
      { name: "C" },
      { name: "C++" },
      { name: "Java" },
    ],
  },
  {
    group: "Frontend",
    color: "#35e0ff",
    skills: [{ name: "React", used: ["seats"] }, { name: "Next.js" }, { name: "Angular" }, { name: "Tailwind CSS" }, { name: "TanStack Query" }],
  },
  {
    group: "Backend",
    color: "#a98bff",
    skills: [
      { name: "FastAPI" },
      { name: "NestJS" },
      { name: "Node.js" },
      { name: "Express" },
      { name: "JWT", used: ["tech-club-portal"] },
      { name: "OAuth 2.0", used: ["tech-club-portal"] },
    ],
  },
  {
    group: "AI and ML",
    color: "#ff8a3d",
    skills: [
      { name: "PyTorch" },
      { name: "TensorFlow" },
      { name: "Stable-Baselines3" },
      { name: "LightGBM" },
      { name: "scikit-learn" },
      { name: "Hugging Face" },
      { name: "OpenCV" },
      { name: "Claude API" },
      { name: "LangGraph" },
      { name: "Streamlit" },
      { name: "Gradio" },
    ],
  },
  {
    group: "Data",
    color: "#35e0ff",
    skills: [
      { name: "PostgreSQL" },
      { name: "PostGIS" },
      { name: "MongoDB" },
      { name: "Redis" },
      { name: "SQLite" },
      { name: "Supabase" },
      { name: "Neo4j" },
      { name: "Qdrant" },
      { name: "Prisma" },
    ],
  },
  {
    group: "Tools",
    color: "#a98bff",
    skills: [
      { name: "Docker" },
      { name: "GitHub Actions", used: ["hedging", "fpl", "earnings", "climate"] },
      { name: "MLflow", used: ["climate"] },
      { name: "DVC", used: ["climate"] },
      { name: "Vercel", used: ["fpl", "seats"] },
      { name: "Render", used: ["tech-club-portal"] },
      { name: "Git" },
      { name: "Postman" },
    ],
  },
];
