export type PerspectiveId =
  | 'beginner'
  | 'technical'
  | 'redteam'
  | 'blueteam'
  | 'executive';

export type RoleId =
  | 'soc-analyst'
  | 'penetration-tester'
  | 'network-engineer'
  | 'cloud-appsec'
  | 'grc-lead'
  | 'bug-bounty-hunter'
  | 'red-team-operator'
  | 'threat-hunter'
  | 'incident-responder'
  | 'malware-analyst'
  | 'detection-engineer'
  | 'threat-intel-analyst'
  | 'iam-engineer'
  | 'devsecops-engineer'
  | 'security-architect'
  | 'exploit-researcher'
  | 'iot-ot-security'
  | 'ai-security-engineer';

export type DiagramType =
  | 'packet-flow'
  | 'query-ast'
  | 'auth-graph'
  | 'log-pipeline'
  | 'defense-layers';

export interface PerspectiveMeta {
  id: PerspectiveId;
  label: string;
  shortLabel: string;
  tagline: string;
  accentHex: string;
  surfaceClass: string;
  textClass: string;
  borderClass: string;
  voice: 'Kore' | 'Charon' | 'Puck' | 'Fenrir' | 'Zephyr';
  voiceStyle: string;
}

export interface RoleMeta {
  id: RoleId;
  title: string;
  shortTitle: string;
  discipline: string;
  track?: 'Offensive' | 'Defensive' | 'Engineering' | 'Governance';
  description: string;
  coreFocus: string;
  image?: string;
}

export interface PerspectiveContent {
  headline: string;
  explanation: string;
  keyPoints: string[];
  analogyOrExample: string;
  actionChecklist: string[];
}

export interface VideoScene {
  id: string;
  index: number;
  title: string;
  durationSec: number;
  diagramStage: number; // 0..4 highlighted stage in the animated diagram
  visualCaption: string;
  nodeLabels: [string, string, string, string];
  statusLabel: string;
  statusTone: 'nominal' | 'warning' | 'critical' | 'protected';
  narration: string;
  perspectiveNotes: Record<PerspectiveId, string>;
}

export interface CodeComparison {
  title: string;
  language: string;
  vulnerableLabel: string;
  vulnerableSnippet: string;
  secureLabel: string;
  secureSnippet: string;
  explanation: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  rationale: string;
}

export interface SecurityTopic {
  id: string;
  roleId: RoleId;
  order: number;
  title: string;
  subtitle: string;
  difficulty: 'Foundational' | 'Intermediate' | 'Advanced';
  durationLabel: string;
  diagramType: DiagramType;
  ethicsNote: string;
  keyTerms: { term: string; definition: string }[];
  perspectives: Record<PerspectiveId, PerspectiveContent>;
  scenes: VideoScene[];
  codeComparison: CodeComparison;
  quiz: QuizQuestion[];
  isCustom?: boolean;
  createdAt?: string;
}

export type ToolCategory =
  | 'Reconnaissance'
  | 'Enumeration'
  | 'Web Testing'
  | 'System & Password Audit'
  | 'Network Analysis'
  | 'SIEM & Monitoring'
  | 'Forensics & IR'
  | 'Cloud & Container'
  | 'Governance & Risk';

export interface ToolCommand {
  command: string;
  purpose: string;
  flags: string;
  stage?: string;
}

export interface SecurityTool {
  id: string;
  name: string;
  category: ToolCategory;
  license: 'Open Source' | 'Free / Commercial' | 'Built-in OS' | 'Framework';
  roles: RoleId[];
  summary: string;
  plainEnglish: string;
  redTeamUse: string;
  blueTeamUse: string;
  safeCommandLabel: string;
  safeCommand: string;
  commands?: ToolCommand[];
  ethicsReminder: string;
}

export const PERSPECTIVES: PerspectiveMeta[] = [
  {
    id: 'beginner',
    label: 'Plain English',
    shortLabel: 'Plain English',
    tagline: 'Intuitive mental models and everyday analogies with zero jargon.',
    accentHex: '#1D4ED8',
    surfaceClass: 'bg-blue-50/70',
    textClass: 'text-blue-800',
    borderClass: 'border-blue-200',
    voice: 'Kore',
    voiceStyle: 'Warm, clear, patient educator explaining concepts simply',
  },
  {
    id: 'technical',
    label: 'Technical Deep-Dive',
    shortLabel: 'Technical',
    tagline: 'Protocol mechanics, system architecture, and exact execution flow.',
    accentHex: '#334155',
    surfaceClass: 'bg-slate-100',
    textClass: 'text-slate-800',
    borderClass: 'border-slate-300',
    voice: 'Charon',
    voiceStyle: 'Precise, methodical senior systems engineer lecturing clearly',
  },
  {
    id: 'redteam',
    label: 'Ethical Hacker (Red Team)',
    shortLabel: 'Red Team',
    tagline: 'How authorized testers discover, validate, and responsibly report weaknesses.',
    accentHex: '#B91C1C',
    surfaceClass: 'bg-red-50/70',
    textClass: 'text-red-800',
    borderClass: 'border-red-200',
    voice: 'Fenrir',
    voiceStyle: 'Focused, analytical penetration tester discussing authorized testing',
  },
  {
    id: 'blueteam',
    label: 'Defender (Blue Team)',
    shortLabel: 'Blue Team',
    tagline: 'Detection telemetry, hardening controls, triage, and containment playbooks.',
    accentHex: '#0F766E',
    surfaceClass: 'bg-teal-50/70',
    textClass: 'text-teal-800',
    borderClass: 'border-teal-200',
    voice: 'Zephyr',
    voiceStyle: 'Calm, structured security operations lead outlining defenses',
  },
  {
    id: 'executive',
    label: 'Executive & Risk',
    shortLabel: 'Executive',
    tagline: 'Business exposure, regulatory impact, likelihood, and remediation priority.',
    accentHex: '#B45309',
    surfaceClass: 'bg-amber-50/70',
    textClass: 'text-amber-900',
    borderClass: 'border-amber-200',
    voice: 'Puck',
    voiceStyle: 'Crisp, composed executive advisor briefing leadership',
  },
];

export const ROLES: RoleMeta[] = [
  {
    id: 'soc-analyst',
    title: 'SOC Analyst',
    shortTitle: 'SOC Analyst',
    discipline: 'Blue Team Defense',
    track: 'Defensive',
    description:
      'Monitor security telemetry, separate real intrusions from noise, investigate suspicious messages, and contain lateral movement early.',
    coreFocus: 'Detection · Triage · Containment',
    image: '/images/role-soc-analyst.jpg',
  },
  {
    id: 'penetration-tester',
    title: 'Penetration Tester',
    shortTitle: 'Pen Tester',
    discipline: 'Ethical Hacking',
    track: 'Offensive',
    description:
      'Think like an adversary under written authorization to uncover injection flaws, client-side exploits, and privilege escalation paths before attackers do.',
    coreFocus: 'Recon · Validation · Responsible Disclosure',
    image: '/images/role-penetration-tester.jpg',
  },
  {
    id: 'bug-bounty-hunter',
    title: 'Bug Bounty Hunter',
    shortTitle: 'Bug Bounty',
    discipline: 'Ethical Hacking',
    track: 'Offensive',
    description:
      'Independently research authorized web, API, and mobile targets inside VDP/bug bounty scope, verify impact safely, and write crisp reproducible reports.',
    coreFocus: 'Scope · Web/API Flaws · PoC Reporting',
    image: '/images/role-penetration-tester.jpg',
  },
  {
    id: 'red-team-operator',
    title: 'Red Team Operator',
    shortTitle: 'Red Team',
    discipline: 'Adversary Emulation',
    track: 'Offensive',
    description:
      'Emulate realistic threat-actor TTPs mapped to MITRE ATT&CK under strict rules of engagement to stress-test detection, response, and blue-team readiness.',
    coreFocus: 'ATT&CK · OPSEC · Purple Teaming',
  },
  {
    id: 'exploit-researcher',
    title: 'Vulnerability Researcher',
    shortTitle: 'Vuln Research',
    discipline: 'Exploit & Binary Research',
    track: 'Offensive',
    description:
      'Audit source code and binaries, run fuzzing campaigns, analyze memory-corruption bugs, assign CVE/CWE/CVSS context, and coordinate vendor fixes.',
    coreFocus: 'Fuzzing · Reverse Eng · Coordinated Disclosure',
  },
  {
    id: 'threat-hunter',
    title: 'Threat Hunter',
    shortTitle: 'Threat Hunter',
    discipline: 'Proactive Defense',
    track: 'Defensive',
    description:
      'Proactively search endpoint, network, and cloud telemetry for subtle attacker behaviors, living-off-the-land abuse, and persistence that evade alerts.',
    coreFocus: 'Hypotheses · Sysmon · Behavioral Hunting',
  },
  {
    id: 'incident-responder',
    title: 'Incident Responder (DFIR)',
    shortTitle: 'DFIR / IR',
    discipline: 'Forensics & Response',
    track: 'Defensive',
    description:
      'Lead containment, eradication, disk/memory/network forensics, evidence preservation, timeline reconstruction, and blameless post-incident recovery.',
    coreFocus: 'Containment · Forensics · Recovery',
    image: '/images/role-soc-analyst.jpg',
  },
  {
    id: 'malware-analyst',
    title: 'Malware Analyst & RE',
    shortTitle: 'Malware RE',
    discipline: 'Malware Analysis',
    track: 'Defensive',
    description:
      'Dissect suspicious binaries safely inside isolated sandboxes using static and dynamic analysis to extract IOCs, YARA rules, and behavior signatures.',
    coreFocus: 'Sandboxing · Static/Dynamic · YARA',
  },
  {
    id: 'detection-engineer',
    title: 'Detection Engineer',
    shortTitle: 'Detection Eng',
    discipline: 'SIEM & Analytics',
    track: 'Defensive',
    description:
      'Design, test, version-control, and tune high-signal detection rules across Sigma, Splunk SPL, Elastic KQL, Wazuh, and Microsoft Sentinel.',
    coreFocus: 'Sigma · SPL/KQL · Alert Tuning',
  },
  {
    id: 'threat-intel-analyst',
    title: 'Threat Intelligence Analyst',
    shortTitle: 'CTI Analyst',
    discipline: 'Threat Intelligence',
    track: 'Defensive',
    description:
      'Collect, verify, and translate adversary TTPs, IOC feeds, and sector campaigns into prioritized defenses and clear leadership risk briefings.',
    coreFocus: 'IOCs · TTPs · MITRE ATT&CK',
  },
  {
    id: 'network-engineer',
    title: 'Network Security Engineer',
    shortTitle: 'Network Sec',
    discipline: 'Infrastructure Defense',
    track: 'Engineering',
    description:
      'Harden transport protocols, verify cryptographic handshakes, absorb volumetric abuse, and isolate internal services with zero-trust boundaries.',
    coreFocus: 'Transport · Cryptography · Segmentation',
    image: '/images/role-network-cloud.jpg',
  },
  {
    id: 'cloud-appsec',
    title: 'Cloud & AppSec Architect',
    shortTitle: 'Cloud & AppSec',
    discipline: 'Application & Cloud',
    track: 'Engineering',
    description:
      'Design resilient authentication flows, lock down cloud metadata boundaries, and prevent excessive identity permissions from chaining into full compromise.',
    coreFocus: 'Identity · APIs · Least Privilege',
    image: '/images/hero-cyber-architecture.jpg',
  },
  {
    id: 'iam-engineer',
    title: 'IAM & AD Specialist',
    shortTitle: 'IAM & AD',
    discipline: 'Identity Security',
    track: 'Engineering',
    description:
      'Secure Active Directory, Kerberos, SSO (SAML/OIDC/OAuth 2.0), phishing-resistant MFA, privileged access, and least-privilege lifecycle governance.',
    coreFocus: 'Kerberos · SSO/OAuth · Zero Trust IAM',
  },
  {
    id: 'devsecops-engineer',
    title: 'DevSecOps Engineer',
    shortTitle: 'DevSecOps',
    discipline: 'Pipeline & Container Sec',
    track: 'Engineering',
    description:
      'Automate security inside CI/CD using SAST, DAST, SCA, secret scanning, SBOM/SLSA provenance, Docker hardening, and Kubernetes policy guardrails.',
    coreFocus: 'CI/CD · SBOM · Containers & K8s',
  },
  {
    id: 'security-architect',
    title: 'Security Architect',
    shortTitle: 'Sec Architect',
    discipline: 'Architecture & Modeling',
    track: 'Engineering',
    description:
      'Blueprint resilient enterprise systems using Zero Trust principles, STRIDE threat modeling, PKI/cryptography design, and defense-in-depth patterns.',
    coreFocus: 'Zero Trust · Threat Modeling · PKI',
  },
  {
    id: 'iot-ot-security',
    title: 'Mobile, IoT & OT/ICS Engineer',
    shortTitle: 'Mobile/IoT/OT',
    discipline: 'Embedded & Wireless',
    track: 'Engineering',
    description:
      'Protect Android/iOS apps, Wi-Fi/Bluetooth devices, embedded firmware, automotive buses, and critical ICS/SCADA industrial control zones.',
    coreFocus: 'Mobile · Firmware · ICS/SCADA',
  },
  {
    id: 'ai-security-engineer',
    title: 'AI & LLM Security Engineer',
    shortTitle: 'AI Security',
    discipline: 'AI & Emerging Tech',
    track: 'Engineering',
    description:
      'Defend LLMs, RAG pipelines, and ML models against prompt injection, data poisoning, excessive agency, sensitive data leaks, and model theft.',
    coreFocus: 'LLM Guardrails · RAG AuthZ · AI RMF',
  },
  {
    id: 'grc-lead',
    title: 'GRC & Security Lead',
    shortTitle: 'GRC & Lead',
    discipline: 'Governance & Risk',
    track: 'Governance',
    description:
      'Translate technical weaknesses into measurable business decisions using threat modeling, incident response governance, and supply-chain verification.',
    coreFocus: 'ISO/NIST · Risk · Compliance & Law',
  },
];
