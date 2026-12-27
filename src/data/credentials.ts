/**
 * Credentials. Put your personal verification URLs in `verifyUrl`
 * (e.g. Microsoft Learn transcript share link, Credly badge, PeopleCert verification).
 * When `verifyUrl` is empty the card links to the issuer's official credential page instead.
 */
export type Credential = {
  id: string;
  name: string;
  issuer: string;
  category: "earned" | "membership" | "roadmap";
  badge?: string;
  code?: string;
  detail: string;
  issuerUrl: string;
  verifyUrl?: string;
  visible?: boolean;
};

export const credentials: Credential[] = [
  {
    id: "sc-300",
    name: "Identity and Access Administrator Associate",
    code: "SC-300",
    issuer: "Microsoft",
    category: "earned",
    badge: "/images/badges/sc-300.webp",
    detail: "Implementing and managing identity, authentication, access management and identity governance with Microsoft Entra ID.",
    issuerUrl: "https://learn.microsoft.com/en-us/credentials/certifications/identity-and-access-administrator/",
    verifyUrl: "",
  },
  {
    id: "az-802",
    name: "Windows Server Administrator Associate",
    code: "AZ-802",
    issuer: "Microsoft",
    category: "earned",
    // Add your official badge image at /public/images/badges/az-802.webp and set: badge: "/images/badges/az-802.webp",
    detail: "Deploying, managing, securing and troubleshooting Windows Server — Active Directory, Hyper-V, DNS/DHCP, file services — on-premises, in Azure and across hybrid environments.",
    issuerUrl: "https://learn.microsoft.com/en-us/credentials/certifications/windows-server-hybrid-administrator/",
    verifyUrl: "",
  },
  {
    id: "itil-5",
    name: "ITIL® (Version 5) Foundation",
    issuer: "PeopleCert",
    category: "earned",
    badge: "/images/badges/itil-5-foundation.webp",
    detail: "The current generation of ITIL: service management concepts and practices for creating value with technology.",
    issuerUrl: "https://www.peoplecert.org/",
    verifyUrl: "",
  },
  {
    id: "google-it",
    name: "Google IT Support Professional Certificate",
    issuer: "Google · Coursera",
    category: "earned",
    badge: "/images/badges/google-it-support.webp",
    detail: "Troubleshooting, networking, operating systems, system administration and IT security fundamentals.",
    issuerUrl: "https://grow.google/certificates/it-support/",
    verifyUrl: "",
  },
  {
    // Not listed in the brief — set visible: true once confirmed.
    id: "comptia-a-plus",
    name: "CompTIA A+",
    issuer: "CompTIA",
    category: "earned",
    badge: "/images/badges/comptia-a-plus.webp",
    detail: "Hardware, operating systems, networking, security and operational procedures.",
    issuerUrl: "https://www.comptia.org/certifications/a",
    visible: false,
  },
  {
    id: "isaca",
    name: "ISACA Member",
    issuer: "ISACA",
    category: "membership",
    badge: "/images/badges/isaca-member.webp",
    detail: "Professional membership in the global association for IT governance, audit, risk and security.",
    issuerUrl: "https://www.isaca.org/",
  },
  {
    id: "isc2",
    name: "ISC2 Candidate",
    issuer: "ISC2",
    category: "membership",
    badge: "/images/badges/isc2-candidate.webp",
    detail: "Candidate status with ISC2 — on the path towards an ISC2 cybersecurity certification.",
    issuerUrl: "https://www.isc2.org/candidate",
  },
  {
    id: "ms-102",
    name: "Microsoft 365 Administrator Expert",
    code: "MS-102",
    issuer: "Microsoft",
    category: "roadmap",
    detail: "Next target: tenant-level Microsoft 365 administration, security and compliance. SC-300 completed as the foundation.",
    issuerUrl: "https://learn.microsoft.com/en-us/credentials/certifications/m365-administrator-expert/",
  },
  {
    id: "isc2-cert",
    name: "ISC2 Certification Pathway",
    issuer: "ISC2",
    category: "roadmap",
    detail: "Progressing from ISC2 Candidate towards a full ISC2 cybersecurity certification.",
    issuerUrl: "https://www.isc2.org/certifications",
  },
];

export const education = [
  {
    name: "Pearson BTEC Higher National Diploma in Business",
    place: "ESOFT Metro Campus",
    status: "Studying",
    detail: "Business, leadership and management — the organisational lens for technology decisions.",
  },
];

/** Vendor platforms referenced in the architecture section (logos are trademarks of their owners). */
export const platforms = [
  { name: "Palo Alto Networks", logo: "/images/vendors/palo-alto-networks.webp" },
  { name: "ManageEngine Log360", logo: "/images/vendors/manageengine-log360.webp" },
];
