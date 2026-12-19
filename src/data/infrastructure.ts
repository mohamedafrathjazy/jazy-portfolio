/**
 * ILLUSTRATIVE architecture only — a conceptual model of the kinds of components I work with.
 * It is NOT an employer network diagram. No hostnames, IPs, topology or configuration details.
 * Coordinates are on a 1000 x 600 canvas.
 */
export type InfraNode = {
  id: string;
  label: string;
  group: "identity" | "cloud" | "security" | "compute" | "edge";
  x: number;
  y: number;
  purpose: string;
  experience: string;
};

export const infraNodes: InfraNode[] = [
  { id: "users", label: "Users & Devices", group: "edge", x: 90, y: 300,
    purpose: "Staff at head office, branches and working remotely — the starting point of every access request.",
    experience: "Day-to-day support and administration for a 300+ user population." },
  { id: "endpoint", label: "Endpoint Management", group: "security", x: 250, y: 130,
    purpose: "Inventory, patching, software deployment and configuration of managed devices.",
    experience: "Endpoint and security management using ManageEngine Endpoint Central." },
  { id: "globalprotect", label: "GlobalProtect", group: "edge", x: 250, y: 470,
    purpose: "Secure remote-access VPN that extends firewall policy to off-site users.",
    experience: "Supporting secure remote connectivity for users outside the office." },
  { id: "entra", label: "Microsoft Entra ID", group: "identity", x: 470, y: 90,
    purpose: "Cloud identity provider — authentication, MFA and Conditional Access for Microsoft 365 and SaaS.",
    experience: "Administering cloud identity, MFA and access policies. SC-300 certified." },
  { id: "ad", label: "Active Directory", group: "identity", x: 470, y: 250,
    purpose: "On-premises directory for users, groups, devices and policy, synchronised with Entra ID (hybrid identity).",
    experience: "Managing hybrid Active Directory and Entra ID identity." },
  { id: "paloalto", label: "Palo Alto Firewalls", group: "security", x: 470, y: 430,
    purpose: "Next-generation firewalls enforcing segmentation and application-aware security policy.",
    experience: "Working with Palo Alto Networks firewalls in a multi-branch environment." },
  { id: "m365", label: "Microsoft 365", group: "cloud", x: 700, y: 90,
    purpose: "Email, collaboration and productivity — Exchange Online, SharePoint, Teams and OneDrive.",
    experience: "Microsoft 365 administration and SharePoint / Power Automate workflow development." },
  { id: "hyperv", label: "Hyper-V Virtualisation", group: "compute", x: 700, y: 250,
    purpose: "Hosts virtual servers for core services and business applications.",
    experience: "Working with Hyper-V and VMware virtual infrastructure." },
  { id: "branches", label: "Branch Connectivity", group: "edge", x: 700, y: 470,
    purpose: "Secure links that connect distributed branches back to central services.",
    experience: "Supporting an environment of approximately 39 branches." },
  { id: "siem", label: "SIEM", group: "security", x: 910, y: 170,
    purpose: "Collects and correlates logs from identity, endpoints and network for threat monitoring.",
    experience: "Using ManageEngine Log360 for log visibility and security monitoring." },
  { id: "veeam", label: "Veeam Backup", group: "compute", x: 910, y: 380,
    purpose: "Backup and recovery for virtual workloads — the last line of resilience.",
    experience: "Working with Veeam backup as part of infrastructure administration." },
];

/** Directed illustrative data flows. */
export const infraLinks: [string, string][] = [
  ["users", "endpoint"],
  ["users", "globalprotect"],
  ["users", "ad"],
  ["endpoint", "entra"],
  ["ad", "entra"],
  ["entra", "m365"],
  ["globalprotect", "paloalto"],
  ["paloalto", "branches"],
  ["paloalto", "hyperv"],
  ["ad", "hyperv"],
  ["hyperv", "veeam"],
  ["m365", "siem"],
  ["entra", "siem"],
  ["paloalto", "siem"],
  ["branches", "hyperv"],
];
