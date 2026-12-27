/**
 * Single source of truth for personal content.
 * Edit here — every section reads from these objects.
 * Rule of this site: only verifiable facts. No invented metrics, outcomes or skill percentages.
 */

export const profile = {
  name: "Mohamed Afrath Jazy",
  shortName: "Afrath Jazy",
  title: "IT Administrator",
  disciplines: ["Enterprise Infrastructure", "Microsoft Cloud", "Cybersecurity", "Digital Transformation"],
  location: "Doha, Qatar",
  origin: "Sri Lanka",
  careerStart: 2019,
  linkedin: "https://www.linkedin.com/in/mohamedafrathjazy/",
  linkedinHandle: "mohamedafrathjazy",
  // Put your CV at public/documents/Mohamed-Afrath-Jazy-CV.pdf, then set this to "/documents/Mohamed-Afrath-Jazy-CV.pdf".
  // While empty, every "Download CV" button stays hidden (no broken links).
  cvPath: "",
  photo: "/images/mohamed-afrath-jazy.webp",
  siteUrl: "https://mohamedafrathjazy.com", // ← change to your real domain before deploying
  headline: ["Building Secure Systems.", "Engineering Intelligent Solutions."],
  manifesto: "I don’t just support technology. I connect, secure, automate and transform it.",
  summary:
    "IT Administrator based in Doha, Qatar, working across identity and cloud administration, endpoint and security management, networking and enterprise applications in a multi-branch financial services environment — with prior experience in healthcare IT.",
};

export const specialties = [
  "Enterprise IT Infrastructure",
  "Microsoft Cloud & Identity",
  "Cybersecurity Operations",
  "Network Engineering",
  "Digital Transformation",
  "IT Service Management",
];

export const stats = [
  { value: new Date().getFullYear() - 2019, suffix: "+", label: "Years since beginning my IT career", note: "Professional experience since 2019" },
  { value: 39, prefix: "≈", label: "Branches in the environment I support", note: "Multi-branch financial services" },
  { value: 2, label: "Industries", note: "Financial services & healthcare" },
  { value: 6, label: "Core technology disciplines", note: "See the ecosystem below" },
];

export type Domain = {
  id: string;
  name: string;
  short: string;
  icon: "server" | "cloud" | "fingerprint" | "network" | "shield" | "sparkles";
  summary: string;
  technologies: string[];
  experience: string[];
  credentials: string[];
};

export const domains: Domain[] = [
  {
    id: "infrastructure",
    name: "Enterprise Infrastructure",
    short: "Infrastructure",
    icon: "server",
    summary: "Keeping servers, virtualisation and backup dependable for a distributed organisation.",
    technologies: ["Windows Server", "Hyper-V", "VMware", "Veeam Backup & Replication", "ManageEngine OpManager Plus"],
    experience: [
      "Support infrastructure serving a 300+ user, multi-branch environment",
      "Virtualisation, backup and infrastructure monitoring as part of daily administration",
    ],
    credentials: ["Microsoft Certified: Windows Server Administrator Associate (AZ-802)", "ITIL® 5 Foundation"],
  },
  {
    id: "cloud",
    name: "Microsoft Cloud",
    short: "Microsoft Cloud",
    icon: "cloud",
    summary: "Running Microsoft 365 as the productivity and collaboration backbone.",
    technologies: ["Microsoft 365", "Exchange Online", "SharePoint Online", "Teams", "Power Automate"],
    experience: [
      "Microsoft 365 administration for users across head office and branches",
      "Building business workflows on SharePoint and Power Automate",
    ],
    credentials: ["Microsoft Certified: Identity and Access Administrator Associate (SC-300)"],
  },
  {
    id: "identity",
    name: "Identity & Access Management",
    short: "Identity & Access",
    icon: "fingerprint",
    summary: "Identity is the new perimeter — managed deliberately, verified continuously.",
    technologies: ["Microsoft Entra ID", "Active Directory (hybrid)", "Multifactor authentication", "Conditional Access", "Group & role-based access"],
    experience: [
      "Administer hybrid identity across on-premises Active Directory and Microsoft Entra ID",
      "Apply MFA, Conditional Access and least-privilege principles to user access",
    ],
    credentials: ["Microsoft Certified: Identity and Access Administrator Associate (SC-300)", "Microsoft Certified: Windows Server Administrator Associate (AZ-802)"],
  },
  {
    id: "networking",
    name: "Networking",
    short: "Networking",
    icon: "network",
    summary: "Connecting branches and people securely and reliably.",
    technologies: ["Palo Alto Networks firewalls", "GlobalProtect VPN", "Fortinet", "SonicWall", "Branch WAN connectivity"],
    experience: [
      "Support connectivity across a multi-branch network",
      "Work with next-generation firewalls and secure remote access",
    ],
    credentials: [],
  },
  {
    id: "security",
    name: "Cybersecurity",
    short: "Cybersecurity",
    icon: "shield",
    summary: "Defense in depth — from identity and endpoint to firewall and log monitoring.",
    technologies: ["ManageEngine Log360 (SIEM)", "ManageEngine Endpoint Central", "Endpoint protection", "Firewall policy", "Security monitoring"],
    experience: [
      "Endpoint and security management as part of the IT Administrator role",
      "Use SIEM tooling for log visibility and threat monitoring",
    ],
    credentials: ["ISACA Member", "ISC2 Candidate"],
  },
  {
    id: "transformation",
    name: "Digital Transformation",
    short: "Transformation",
    icon: "sparkles",
    summary: "Turning manual processes into structured, traceable digital workflows.",
    technologies: ["SharePoint", "Power Automate", "ManageEngine ServiceDesk Plus", "Web development", "ITSM practices"],
    experience: [
      "Designing a management task & correspondence portal from a software requirements specification",
      "Setting up IT service management tooling and practices",
    ],
    credentials: ["ITIL® 5 Foundation"],
  },
];

export const timeline = [
  {
    period: "2019 – 2021",
    role: "IT Support Specialist",
    place: "Sri Lanka",
    theme: "Foundation",
    points: ["Began a professional IT career in end-user and technical support", "Built the troubleshooting discipline everything since rests on"],
  },
  {
    period: "2022 – 2025",
    role: "IT Support Engineer",
    place: "Qatar · Financial services",
    theme: "Scale",
    points: ["Moved to Qatar and into a multi-branch financial services environment", "Broadened into networking, Microsoft 365, identity and infrastructure support"],
  },
  {
    period: "2025 – 2026",
    role: "Healthcare IT Support",
    place: "Qatar · Healthcare",
    theme: "Criticality",
    points: ["Supported IT in a healthcare setting, including clinical imaging systems (RIS / PACS)", "Worked where uptime directly affects patient services"],
  },
  {
    period: "2026 – Present",
    role: "IT Administrator",
    place: "Qatar · Financial services",
    theme: "Ownership",
    points: [
      "Rejoined as Senior IT Support and was promoted to IT Administrator within two months",
      "Own identity & cloud administration, endpoint & security management, networking and enterprise applications",
    ],
  },
];

export const nav = [
  { href: "/#ecosystem", label: "Expertise" },
  { href: "/#infrastructure", label: "Architecture" },
  { href: "/#projects", label: "Projects" },
  { href: "/#journey", label: "Journey" },
  { href: "/#credentials", label: "Credentials" },
  { href: "/knowledge", label: "Knowledge" },
];
