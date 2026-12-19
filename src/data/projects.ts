/**
 * Case studies. All diagrams and demos are conceptual and sanitised.
 * `status` is shown on each card — never mark something "In production" unless you have confirmed it.
 */
export type Project = {
  slug: string;
  title: string;
  kicker: string;
  status: "In development" | "Ongoing responsibility" | "Completed" | "Conceptual case study";
  icon: "workflow" | "building" | "cloud" | "lock" | "heart" | "rocket";
  summary: string;
  problem: string;
  solution: string;
  contribution: string[];
  value: string[];
  stack: string[];
  flow: { label: string; detail: string }[];
};

export const flagship: Project = {
  slug: "management-task-correspondence-portal",
  title: "Management Task & Correspondence Portal",
  kicker: "Flagship project",
  status: "In development",
  icon: "workflow",
  summary:
    "A structured digital workspace for management tasks and official correspondence — replacing scattered email threads with traceable workflows.",
  problem:
    "Management tasks and correspondence were tracked across inboxes and informal follow-ups, making ownership, status and approvals hard to see at a glance.",
  solution:
    "A portal built from a software requirements specification, using SharePoint as the data layer, Power Automate for workflow and notifications, email integration, and a separately hosted web frontend.",
  contribution: [
    "Translated the SRS into data structures, workflow stages and user journeys",
    "Designed the SharePoint lists and Power Automate approval and notification flows",
    "Built the web frontend and integrated it with the Microsoft 365 backend",
  ],
  value: [
    "One place to see every task’s owner, stage and history",
    "Consistent approval steps instead of ad-hoc email chains",
    "Reporting built on structured data rather than manual collation",
  ],
  stack: ["SharePoint Online", "Power Automate", "Microsoft 365", "Exchange Online", "HTML / CSS / JavaScript"],
  flow: [
    { label: "Task creation", detail: "A manager raises a task or logs incoming correspondence with category, priority and due date." },
    { label: "Assignment", detail: "The item is routed to an owner; Power Automate notifies them by email." },
    { label: "Progress tracking", detail: "Owners update status and add notes — every change is timestamped." },
    { label: "Approvals", detail: "Completed work moves through a defined approval step before it is closed." },
    { label: "Reporting", detail: "Structured data feeds status views: open, overdue and completed by owner or category." },
  ],
};

export const caseStudies: Project[] = [
  {
    slug: "multi-branch-enterprise-infrastructure",
    title: "Multi-Branch Enterprise Infrastructure",
    kicker: "Infrastructure",
    status: "Ongoing responsibility",
    icon: "building",
    summary: "Supporting the infrastructure behind an organisation of approximately 39 branches.",
    problem: "Distributed branches need the same reliable access to central services as head office — with limited on-site IT.",
    solution: "Centralised identity, virtualised core services, monitored connectivity and dependable backup, administered from the centre.",
    contribution: ["Day-to-day administration of servers, virtualisation and backup", "Supporting branch connectivity and infrastructure monitoring", "Coordinating with users across sites to resolve issues"],
    value: ["Consistent services across all locations", "Faster diagnosis through central visibility", "Resilience through backup and recovery practice"],
    stack: ["Windows Server", "Hyper-V", "VMware", "Veeam", "OpManager Plus"],
    flow: [
      { label: "Branch", detail: "Users and devices at each location." },
      { label: "Secure link", detail: "Connectivity back to central services." },
      { label: "Core services", detail: "Identity, file, application and print services." },
      { label: "Monitoring", detail: "Availability and performance visibility." },
      { label: "Backup", detail: "Protected and recoverable workloads." },
    ],
  },
  {
    slug: "microsoft-365-identity-management",
    title: "Microsoft 365 & Identity Management",
    kicker: "Microsoft Cloud",
    status: "Ongoing responsibility",
    icon: "cloud",
    summary: "Hybrid identity across Active Directory and Microsoft Entra ID, powering Microsoft 365.",
    problem: "Users need one identity that works on-premises and in the cloud — without weakening security.",
    solution: "Hybrid identity with synchronised accounts, MFA, Conditional Access and role-based group design.",
    contribution: ["Administer user, group and licence lifecycle", "Apply MFA and access policies", "Support Exchange Online, SharePoint and Teams"],
    value: ["Single sign-in experience for users", "Access tied to role, not to individual requests", "Identity controls aligned with SC-300 practice"],
    stack: ["Microsoft Entra ID", "Active Directory", "Microsoft 365", "Exchange Online", "Teams"],
    flow: [
      { label: "Joiner", detail: "Account created with the right groups and licence." },
      { label: "Sync", detail: "Identity synchronised between AD and Entra ID." },
      { label: "Protect", detail: "MFA and Conditional Access apply at sign-in." },
      { label: "Mover", detail: "Access updated when the role changes." },
      { label: "Leaver", detail: "Access removed promptly and completely." },
    ],
  },
  {
    slug: "cybersecurity-secure-remote-access",
    title: "Cybersecurity & Secure Remote Access",
    kicker: "Security",
    status: "Ongoing responsibility",
    icon: "lock",
    summary: "Layered controls from firewall and VPN to endpoint and log monitoring.",
    problem: "Remote and branch users must reach internal resources without opening the organisation to risk.",
    solution: "Next-generation firewalls with GlobalProtect remote access, managed endpoints and SIEM-based monitoring.",
    contribution: ["Support firewall and remote-access operations", "Endpoint and security management", "Use SIEM tooling for log review and monitoring"],
    value: ["Remote work without flat network access", "Visibility across identity, endpoint and network", "Defense in depth instead of a single control"],
    stack: ["Palo Alto Networks", "GlobalProtect", "Endpoint Central", "Log360 SIEM"],
    flow: [
      { label: "Connect", detail: "User starts a GlobalProtect session." },
      { label: "Verify", detail: "Identity and device are checked." },
      { label: "Enforce", detail: "Firewall policy limits what is reachable." },
      { label: "Log", detail: "Events are forwarded to the SIEM." },
      { label: "Review", detail: "Anomalies are investigated." },
    ],
  },
  {
    slug: "healthcare-it-infrastructure",
    title: "Healthcare IT Infrastructure",
    kicker: "Healthcare",
    status: "Completed",
    icon: "heart",
    summary: "IT support in a healthcare environment, including clinical imaging systems.",
    problem: "In healthcare, system downtime affects patient services directly — support has to be fast and careful.",
    solution: "Responsive support for clinical and administrative systems, including RIS / PACS imaging workflows.",
    contribution: ["Supported users and systems in a medical services organisation", "Worked with RIS and PACS imaging systems", "Handled issues with clinical urgency in mind"],
    value: ["Continuity for clinical teams", "Experience with regulated, high-availability systems", "A second industry perspective alongside financial services"],
    stack: ["RIS", "PACS", "Windows", "Networking", "Microsoft 365"],
    flow: [
      { label: "Request", detail: "A clinical or admin user reports an issue." },
      { label: "Triage", detail: "Impact on patient services sets priority." },
      { label: "Resolve", detail: "Fix applied with minimal disruption." },
      { label: "Verify", detail: "User confirms systems are working." },
      { label: "Record", detail: "Ticket closed with notes for the team." },
    ],
  },
  {
    slug: "enterprise-technology-rollouts",
    title: "Enterprise Technology Rollouts",
    kicker: "Transformation",
    status: "Conceptual case study",
    icon: "rocket",
    summary: "How I approach introducing new platforms — from service desk tooling to workflow automation.",
    problem: "New tools fail when they are installed but not adopted.",
    solution: "A structured rollout: requirements, pilot, configuration, training and support — guided by ITIL practices.",
    contribution: ["Set up ManageEngine ServiceDesk Plus for IT service management", "Plan configuration around real support workflows", "Document and support users through change"],
    value: ["Tools that match how people actually work", "Measurable service management from day one", "Change delivered with documentation"],
    stack: ["ServiceDesk Plus", "SharePoint", "Power Automate", "ITIL® 5"],
    flow: [
      { label: "Discover", detail: "Understand current process and pain points." },
      { label: "Design", detail: "Configure the tool around the target process." },
      { label: "Pilot", detail: "Test with a small group and adjust." },
      { label: "Rollout", detail: "Deploy with training and documentation." },
      { label: "Improve", detail: "Review feedback and refine." },
    ],
  },
];

export const allProjects = [flagship, ...caseStudies];
