/**
 * All copy and links for the portfolio live here.
 * Edit this file first — nothing else needs to change to update the site.
 *
 * TODO(Carl): everything marked "Placeholder" below is a stand-in. Replace it
 * with your own details, then delete this comment.
 */

export type Project = {
  title: string;
  year: string;
  /** One-line teaser shown in the project list. */
  summary: string;
  tags: readonly string[];
  /** Longer intro shown at the top of the case-study modal. */
  description: string;
  /** The concrete issues you ran into, one per bullet. */
  problems: readonly string[];
  /** What you built and why it works, one per bullet. */
  solution: readonly string[];
  github?: string;
  live?: string;
  /**
   * Optional screenshots shown in the modal as a horizontal strip — add as
   * many or as few as you like. Drop the files in public/projects/ and
   * reference them here, e.g.
   * { src: "/projects/sk-ledge-01.png", alt: "Ledger dashboard" }.
   * Until you add any, the modal shows two placeholder frames.
   */
  screenshots?: readonly { src: string; alt: string }[];
};

export type SkillLevel = "core" | "working" | "familiar";

export type Skill = {
  name: string;
  /** core = reach for it first, working = shipped with it, familiar = used it. */
  level: SkillLevel;
};

export type Social = { label: string; href: string };

export type Certification = {
  name: string;
  issuer: string;
  year: string;
  /** Public badge / credential page so a recruiter can verify it. */
  verifyUrl?: string;
};

export const site = {
  name: "Carl Aldouz D. Bicol",
  /** Shown in the portrait frame until you add a photo. */
  initials: "CB",
  role: "Full-Stack Developer",
  /** Hero subline — one or two sentences, written for recruiters. */
  tagline:
    "Recent Information Technology graduate building full-stack products in TypeScript, Next, and Node. Open to a first full-time role — or a freelance client.",
  description:
    "Carl Aldouz D. Bicol is an information technology graduate and full-stack developer building web products with TypeScript, Next, and Node.",
  location: "Batangas, Philippines", // Placeholder
  /** Used for the live clock. Any IANA timezone works. */
  timeZone: "Asia/Manila",
  email: "carlbicoll@gmail.com", // Placeholder
  /** Drop your PDF at public/resume.pdf (a placeholder is already there). */
  resumeUrl: "/resume.pdf",
  /** Photo in public/ — set to null to fall back to the initials frame. */
  photo: "/profile-cropped.jpg" as string | null,
  available: true,

  socials: [
    { label: "GitHub", href: "https://github.com/carlbicoll" }, // Placeholder
    { label: "LinkedIn", href: "https://www.linkedin.com/in/carlbicoll" }, // Placeholder
    { label: "Email", href: "mailto:carlbicoll@gmail.com" }, // Placeholder
  ] satisfies Social[],

  bio: [
    "I'm a recent information technology graduate who likes shipping things more than talking about them. Most of what I build lives on the web: interfaces that feel quick, APIs that make sense, and the small details that people actually notice.",
    "I finished my degree in 2027, and I'm working through the full stack properly: TypeScript and Next on the front, Node and Postgres behind it, and the deployment side in between. I'm looking for a first full-time role or a freelance project where I can learn from people who have shipped before.",
  ],

  stats: [
    { label: "status", value: "2027 graduate" },
    { label: "focus", value: "full-stack" },
    { label: "open to", value: "jobs" },
  ],

  skills: [
    {
      group: "Languages",
      items: [
        { name: "TypeScript", level: "core" },
        { name: "JavaScript", level: "core" },
        { name: "Python", level: "working" },
      ],
    },
    {
      group: "Frontend",
      items: [
        { name: "React", level: "core" },
        { name: "Next.js", level: "core" },
        { name: "Tailwind CSS", level: "core" },
        { name: "Framer Motion", level: "familiar" },
      ],
    },
    {
      group: "Backend",
      items: [
        { name: "Node.js", level: "core" },
        { name: "PostgreSQL", level: "core" },
        { name: "REST APIs", level: "core" },
        { name: "Supabase", level: "core" },
        { name: "Firebase", level: "familiar" },
      ],
    },
    {
      group: "Tools",
      items: [
        { name: "Git / GitHub", level: "core" },
        { name: "Figma", level: "familiar" },
        { name: "Postman", level: "working" },
        { name: "Vercel", level: "working" },
      ],
    },
  ] satisfies { group: string; items: Skill[] }[],

  /** Education, internships, org work — most recent first. */
  experience: [
    {
      period: "2023 — 2027",
      role: "BS Information Technology",
      org: "University of Batangas", // Placeholder
      points: [
        "Graduated 2027, focused on software engineering and web systems.",
      ],
    },
    {
      period: "2026",
      role: "Intern",
      org: "Company Placeholder", // Placeholder
      points: [
        "Shipped reusable UI components for an internal admin dashboard.",
      ],
    },
  ],

  /** verifyUrl opens the public badge so a recruiter can confirm it. */
  certifications: [
    {
      name: "Linux Unhatched",
      issuer: "Cisco",
      year: "2024",
      // Placeholder — swap for your own Credly badge URL.
      verifyUrl: "https://www.credly.com/users/carlbicoll",
    },
    {
      name: "Introduction to Cybersecurity",
      issuer: "Cisco",
      year: "2026",
      // Placeholder — swap for your own Credly badge URL.
      verifyUrl: "https://www.credly.com/users/carlbicoll",
    },
    {
      name: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services",
      year: "2026",
      // AWS credential verification page — paste your own credential URL.
      verifyUrl: "https://aws.amazon.com/verification/",
    },
  ] satisfies Certification[],

  projects: [
    {
      title: "SK-Ledge",
      year: "2026",
      summary:
        "A blockchain-based ledger system for secure and transparent record-keeping, leveraging smart contracts and decentralized storage for the Sangguniang Kabataan in Batangas Province.",
      tags: [
        "Next.js",
        "Supabase",
        "Tailwind",
        "Framer Motion",
        "TypeScript",
        "Solidity",
        "Base Mainnet",
      ],
      // Placeholder case study — replace with your real notes.
      description:
        "SK-Ledge is a records platform for Sangguniang Kabataan councils in Batangas Province. Budget documents, resolutions, and project records are written to a public ledger so residents can confirm what was spent without asking for access.",
      problems: [
        "Council records lived in private spreadsheets and group chats, so residents had no way to verify how funds were spent.",
        "An edit to a record could not be traced back to a person or a date.",
        "Staff are not developers and could not be asked to sign wallet transactions for every entry.",
      ],
      solution: [
        "Records are hashed on Base Mainnet through a small Solidity contract while the readable copy stays in Supabase, so the chain only holds what has to be tamper-proof.",
        "A Next.js admin panel gives staff a familiar form to publish from, so no one has to sign a wallet transaction to file a record.",
        "The public ledger is presented as a plain timeline with Framer Motion instead of a list of raw transactions.",
      ],
      github: "https://github.com/carlbicoll", // Placeholder
      live: "https://www.sk-ledge.com",
      // Add screenshots once they exist:
      // screenshots: [
      //   { src: "/projects/sk-ledge-01.png", alt: "Public ledger timeline" },
      // ],
    },
  ] satisfies Project[],
} as const;

export const nav = [
  { id: "projects", label: "projects" },
  { id: "about", label: "about" },
  { id: "stack", label: "stack" },
  { id: "path", label: "path" },
  { id: "contact", label: "contact" },
] as const;
