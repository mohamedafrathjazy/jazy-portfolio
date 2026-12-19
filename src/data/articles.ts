/**
 * Knowledge Hub.
 * To publish a new article: copy one object below, give it a unique `slug`, set `published: true`.
 * Body blocks: { h2 }, { h3 }, { p }, { ul: [...] }. A page is generated automatically at /knowledge/<slug>/.
 * To attach a downloadable file, put it in /public/documents and set `download`.
 */
export type Block = { h2: string } | { h3: string } | { p: string } | { ul: string[] };

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: "Certification" | "Infrastructure" | "Cybersecurity" | "Reflection";
  date: string; // ISO
  readMinutes: number;
  featured?: boolean;
  published: boolean;
  download?: { label: string; href: string; size?: string };
  body: Block[];
};

export const articles: Article[] = [
  {
    slug: "itil-5-foundation-learning-experience",
    title: "My ITIL® 5 Foundation Learning Experience",
    excerpt: "A personal account of preparing for and earning the ITIL® (Version 5) Foundation certification — what I studied, what changed my thinking, and how it applies to day-to-day IT work.",
    category: "Certification",
    date: "2026-12-01",
    readMinutes: 6,
    featured: true,
    published: true,
    download: {
      label: "Download the full PDF",
      // Place the PDF at /public/documents/ITIL-5-Foundation-Learning-Experience.pdf
      href: "/documents/ITIL-5-Foundation-Learning-Experience.pdf",
    },
    body: [
      { p: "This article accompanies my personal write-up on earning the ITIL® (Version 5) Foundation certification from PeopleCert. The full document is available to download below." },
      { h2: "Why ITIL, and why now" },
      { p: "Technical skill keeps systems running; service management makes sure they deliver value to the people who depend on them. ITIL gives a shared language for that — useful whether you are resolving a single ticket or planning a new platform." },
      { h2: "Where it shows up in my work" },
      { ul: ["Structuring how requests and incidents flow through a service desk", "Thinking about rollouts as change, not just installation", "Connecting technical work to business outcomes"] },
    ],
  },
  {
    slug: "conditional-access-practical-baseline",
    title: "Conditional Access: Thinking in Signals, Decisions and Controls",
    excerpt: "A plain-language guide to how Microsoft Entra Conditional Access evaluates a sign-in — and why it is the policy engine of Zero Trust identity.",
    category: "Cybersecurity",
    date: "2026-11-15",
    readMinutes: 5,
    published: true,
    body: [
      { p: "Conditional Access is easiest to understand as an if-then engine: if a sign-in matches certain conditions, then apply certain controls." },
      { h2: "1. Signals" },
      { p: "Every sign-in carries context: who the user is, which application they want, the device they are using, where they are signing in from, and the assessed risk of the session." },
      { h2: "2. Decisions" },
      { p: "Policies evaluate those signals. The outcome is one of three things: allow, allow with requirements, or block." },
      { h2: "3. Controls" },
      { ul: ["Require multifactor authentication", "Require a compliant or hybrid-joined device", "Limit session capabilities for unmanaged devices", "Block legacy authentication protocols"] },
      { h2: "Good habits" },
      { ul: ["Start new policies in report-only mode and review the impact", "Keep emergency-access accounts excluded and monitored", "Name policies clearly so their intent is obvious months later"] },
    ],
  },
  {
    slug: "hybrid-identity-explained",
    title: "Hybrid Identity Explained: Active Directory and Entra ID Together",
    excerpt: "Why most organisations run both directories, how identities stay in sync, and what that means for administrators.",
    category: "Infrastructure",
    date: "2026-10-20",
    readMinutes: 4,
    published: true,
    body: [
      { p: "Many organisations still depend on on-premises Active Directory for servers, file shares, group policy and legacy applications — while Microsoft 365 relies on Microsoft Entra ID. Hybrid identity connects the two." },
      { h2: "How the bridge works" },
      { p: "A synchronisation service copies users and groups from Active Directory to Entra ID, so people keep one identity and one password across both worlds." },
      { h2: "What administrators need to remember" },
      { ul: ["The source of authority for synced accounts is on-premises — change it there", "Cloud-only features such as Conditional Access apply on the Entra side", "Joiner-mover-leaver discipline matters twice as much when two directories are involved"] },
    ],
  },
];

export const publishedArticles = articles
  .filter((a) => a.published)
  .sort((a, b) => +new Date(b.date) - +new Date(a.date));
