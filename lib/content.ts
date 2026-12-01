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
  summary: string;
  tags: string[];
  /** Leave undefined while there is no case study — the row renders as "soon". */
  href?: string;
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
      items: ["TypeScript", "JavaScript", "Python"],
    },
    {
      group: "Frontend",
      items: [
        "React",
        "Next.js",
        "Tailwind CSS",
        "HTML / CSS",
        "Framer Motion",
        "PWA",
      ],
    },
    {
      group: "Backend",
      items: [
        "Node.js",
        "Express",
        "PostgreSQL",
        "REST APIs",
        "Supabase",
        "Firebase",
      ],
    },
    {
      group: "Tools",
      items: ["Git / GitHub", "Figma", "Postman", "Vercel"],
    },
  ],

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
      href: "https://www.sk-ledge.com",
    },
  ] satisfies Project[],
} as const;

export const nav = [
  { id: "about", label: "about" },
  { id: "projects", label: "projects" },
  { id: "stack", label: "stack" },
  { id: "path", label: "path" },
  { id: "contact", label: "contact" },
] as const;
