import {
  CATALOG_TOPICS,
  CatalogTopic,
  EncyclopediaDomain,
} from '@/lib/encyclopedia';
import { SECURITY_TOOLS } from '@/lib/tools';
import { SecurityTool, ToolCommand } from '@/lib/types';
import { getDeepExplanation } from '@/lib/deep-explanations';

export interface TopicReference {
  label: string;
  url: string;
  type: 'Standard' | 'Documentation' | 'Framework' | 'Guide';
}

export interface TopicQuizItem {
  question: string;
  options: string[];
  correctIndex: number;
  rationale: string;
}

export interface TopicInterviewQA {
  question: string;
  answer: string;
  level: string;
}

export interface TopicInstallInfo {
  toolName: string;
  command: string;
  note: string;
}

export interface FullTopicPageData {
  topic: CatalogTopic;
  initialDeepExplanation?: string;
  definition: string;
  fundamentals: string[];
  whyImportant: string[];
  prerequisites: CatalogTopic[];
  terminology: { term: string; explanation: string }[];
  typesAndClassifications: { name: string; detail: string }[];
  internalWorking: string[];
  architectureComponents: { component: string; role: string }[];
  methodology: { step: string; detail: string }[];
  realWorldScenarios: { title: string; narrative: string }[];
  relatedTopics: CatalogTopic[];
  tools: SecurityTool[];
  installInstructions: TopicInstallInfo[];
  commands: (ToolCommand & { toolName: string })[];
  parameterRows: { flag: string; meaning: string; toolName: string }[];
  sampleOutput: string;
  outputInterpretation: string[];
  practicalLabs: { title: string; environment: string; steps: string[] }[];
  exercises: string[];
  attackTechniques: string[];
  detectionMethods: string[];
  preventionMitigation: string[];
  industryUseCases: { sector: string; usage: string }[];
  commonMistakes: string[];
  troubleshooting: { issue: string; fix: string }[];
  advancedConcepts: string[];
  interviewQuestions: TopicInterviewQA[];
  quiz: TopicQuizItem[];
  practicalAssessment: string[];
  references: TopicReference[];
  prevTopic?: CatalogTopic;
  nextTopic?: CatalogTopic;
}

const TOOL_INSTALL_MAP: Record<string, { command: string; note: string }> = {
  nmap: { command: 'sudo apt update && sudo apt install -y nmap   # macOS: brew install nmap', note: 'Verify version with `nmap --version`' },
  'burp-suite': { command: 'Download Community Edition from portswigger.net/burp/communitydownload', note: 'Bind local proxy strictly to 127.0.0.1:8080' },
  'owasp-zap': { command: 'docker pull ghcr.io/zaproxy/zaproxy:stable   # macOS: brew install --cask zap', note: 'Run baseline scripts safely against localhost/staging' },
  amass: { command: 'go install -v github.com/owasp-amass/amass/v4/...@master', note: 'Or install via `brew install amass` on macOS' },
  ffuf: { command: 'go install github.com/ffuf/ffuf/v2@latest   # Debian/Kali: sudo apt install ffuf', note: 'Pair with curated lab wordlists and `-rate` throttling' },
  sqlmap: { command: 'sudo apt install -y sqlmap   # macOS: brew install sqlmap', note: 'Use strictly against isolated authorized training labs' },
  metasploit: { command: 'Pre-installed on Kali Linux; official installer via rapid7.com/msf', note: 'Use exclusively inside legal isolated lab ranges' },
  wireshark: { command: 'sudo apt install -y wireshark tshark   # macOS: brew install --cask wireshark', note: 'Grant non-root capture group only when authorized' },
  tcpdump: { command: 'sudo apt install -y tcpdump   # Built into macOS & most Linux distros', note: 'Check interfaces with `tcpdump -D`' },
  zeek: { command: 'sudo apt install -y zeek   # macOS: brew install zeek', note: 'Analyze offline PCAPs cleanly with `zeek -r sample.pcap`' },
  suricata: { command: 'sudo apt install -y suricata suricata-update', note: 'Validate rules safely via `suricata -T`' },
  'splunk-elastic': { command: 'docker run -p 9200:9200 docker.elastic.co/elasticsearch/elasticsearch:8.x', note: 'Use official lab trial images for local query practice' },
  wazuh: { command: 'Deploy single-node lab stack via github.com/wazuh/wazuh-docker', note: 'Verify manager daemon with `systemctl status wazuh-manager`' },
  sysmon: { command: 'Download Sysinternals Sysmon64.exe from learn.microsoft.com/sysinternals', note: 'Install with `Sysmon64.exe -accepteula -i config.xml`' },
  osquery: { command: 'sudo apt install -y osquery   # macOS: brew install osquery', note: 'Launch interactive shell via `osqueryi`' },
  volatility: { command: 'pip3 install volatility3   # Kali: sudo apt install volatility3', note: 'Run read-only against authorized RAM snapshots' },
  cyberchef: { command: 'docker run -p 8000:80 ghcr.io/gchq/cyberchef:latest', note: 'Always use offline local instance for sensitive logs' },
  trivy: { command: 'brew install trivy   # Linux: official Aqua Security apt/rpm repo', note: 'Run filesystem scan via `trivy fs .`' },
  gitleaks: { command: 'brew install gitleaks   # Linux: release tarball or go install', note: 'Always append `--redact` inside shared CI logs' },
  prowler: { command: 'pip3 install prowler   # Or run ghcr.io/prowler-cloud/prowler', note: 'Attach read-only IAM audit credentials strictly' },
  semgrep: { command: 'pip3 install semgrep   # macOS: brew install semgrep', note: 'Run locally with `semgrep scan --config auto .`' },
  'mitre-attack': { command: 'Access hosted matrix at attack.mitre.org or Navigator at mitre-attack.github.io', note: 'Export JSON layers directly into Git repos' },
  'whois-dig': { command: 'sudo apt install -y whois dnsutils   # Built into macOS', note: 'Query your own DNS records safely with `dig`' },
  theharvester: { command: 'sudo apt install -y theharvester   # Or pip3 install theHarvester', note: 'Use passive backends like `crtsh` for zero-touch recon' },
  'recon-ng': { command: 'sudo apt install -y recon-ng   # Pre-installed on Kali Linux', note: 'Keep each authorized target inside a dedicated workspace' },
  'enum4linux-smb': { command: 'sudo apt install -y smbclient enum4linux', note: 'Test SMB null sessions strictly inside approved lab VLANs' },
  netcat: { command: 'sudo apt install -y netcat-openbsd   # Built into macOS', note: 'Verify TCP connectivity cleanly with `nc -zv`' },
  nikto: { command: 'sudo apt install -y nikto   # macOS: brew install nikto', note: 'Scans are loud—run strictly on owned staging servers' },
  searchsploit: { command: 'sudo apt install -y exploitdb   # macOS: brew install exploitdb', note: 'Search offline CVE entries via `searchsploit --cve`' },
  openssl: { command: 'sudo apt install -y openssl   # Built into Linux & macOS', note: 'Inspect TLS certificates via `openssl s_client`' },
  gobuster: { command: 'go install github.com/OJ/gobuster/v3@latest   # Apt: sudo apt install gobuster', note: 'Always limit threads/delays inside lab environments' },
  'john-the-ripper': { command: 'sudo apt install -y john   # macOS: brew install john-jumbo', note: 'Audit synthetic or authorized lab hashes only' },
  hashcat: { command: 'sudo apt install -y hashcat   # macOS: brew install hashcat', note: 'Run safe KDF speed benchmarks via `hashcat -b`' },
  hydra: { command: 'sudo apt install -y hydra   # macOS: brew install hydra', note: 'Use strictly on isolated lab lockout tests' },
  bloodhound: { command: 'Deploy BloodHound CE via github.com/SpecterOps/BloodHound Docker Compose', note: 'Run read-only AD graph hygiene audits in labs' },
  'linpeas-winpeas': { command: 'Download official PEASS-ng releases inside isolated lab VMs only', note: 'Use native `sudo -l` / `find` checks where scripts are unneeded' },
};

const DOMAIN_REFERENCES: Record<EncyclopediaDomain, TopicReference[]> = {
  'Fundamentals & Principles': [
    { label: 'NIST Cybersecurity Framework (CSF 2.0)', url: 'https://www.nist.gov/cyberframework', type: 'Framework' },
    { label: 'CIS Critical Security Controls v8', url: 'https://www.cisecurity.org/controls', type: 'Standard' },
    { label: 'NIST Glossary of Security Terms (CSRC)', url: 'https://csrc.nist.gov/glossary', type: 'Documentation' },
  ],
  'Network & Protocol Security': [
    { label: 'IETF RFC Editor (TCP, IP, DNS, TLS, SSH)', url: 'https://www.rfc-editor.org/', type: 'Standard' },
    { label: 'Wireshark Official User Guide', url: 'https://www.wireshark.org/docs/', type: 'Documentation' },
    { label: 'NIST SP 800-41 Firewall Guidelines', url: 'https://csrc.nist.gov/publications/detail/sp/800-41/rev-1/final', type: 'Guide' },
  ],
  'Web Application Security': [
    { label: 'OWASP Top 10 Web Application Risks', url: 'https://owasp.org/www-project-top-ten/', type: 'Standard' },
    { label: 'OWASP ASVS Verification Standard', url: 'https://owasp.org/www-project-application-security-verification-standard/', type: 'Standard' },
    { label: 'PortSwigger Web Security Academy', url: 'https://portswigger.net/web-security', type: 'Guide' },
  ],
  'Ethical Hacking & Recon': [
    { label: 'Penetration Testing Execution Standard (PTES)', url: 'http://www.pentest-standard.org/', type: 'Framework' },
    { label: 'OWASP Web Security Testing Guide (WSTG)', url: 'https://owasp.org/www-project-web-security-testing-guide/', type: 'Guide' },
    { label: 'MITRE ATT&CK Enterprise Matrix', url: 'https://attack.mitre.org/', type: 'Framework' },
  ],
  'System & Endpoint Security': [
    { label: 'CIS Operating System Benchmarks', url: 'https://www.cisecurity.org/cis-benchmarks', type: 'Standard' },
    { label: 'Microsoft Windows Security Documentation', url: 'https://learn.microsoft.com/en-us/windows/security/', type: 'Documentation' },
    { label: 'Linux Security Modules & auditd Docs', url: 'https://docs.kernel.org/admin-guide/LSM/index.html', type: 'Documentation' },
  ],
  'Active Directory & Identity': [
    { label: 'Microsoft Securing Active Directory', url: 'https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/best-practices-for-securing-active-directory', type: 'Guide' },
    { label: 'NIST SP 800-63B Digital Identity Guidelines', url: 'https://pages.nist.gov/800-63-3/sp800-63b.html', type: 'Standard' },
    { label: 'OAuth 2.0 Security Best Current Practice (RFC 9700)', url: 'https://datatracker.ietf.org/doc/rfc9700/', type: 'Standard' },
  ],
  'Cloud & Container Security': [
    { label: 'AWS Security Best Practices Whitepaper', url: 'https://docs.aws.amazon.com/whitepapers/latest/aws-overview/security-processes.html', type: 'Guide' },
    { label: 'Kubernetes Security Documentation', url: 'https://kubernetes.io/docs/concepts/security/', type: 'Documentation' },
    { label: 'NIST SP 800-190 Container Security', url: 'https://csrc.nist.gov/publications/detail/sp/800-190/final', type: 'Standard' },
  ],
  'DevSecOps & Secure Coding': [
    { label: 'OWASP Cheat Sheet Series', url: 'https://cheatsheetseries.owasp.org/', type: 'Guide' },
    { label: 'SLSA Supply-Chain Levels Framework', url: 'https://slsa.dev/', type: 'Framework' },
    { label: 'NIST SSDF (SP 800-218)', url: 'https://csrc.nist.gov/Projects/ssdf', type: 'Standard' },
  ],
  'Cryptography & PKI': [
    { label: 'NIST Cryptographic Standards & PQC', url: 'https://csrc.nist.gov/projects/post-quantum-cryptography', type: 'Standard' },
    { label: 'RFC 8446 — TLS Protocol Version 1.3', url: 'https://datatracker.ietf.org/doc/html/rfc8446', type: 'Standard' },
    { label: 'OWASP Cryptographic Storage Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html', type: 'Guide' },
  ],
  'Malware & Threat Intelligence': [
    { label: 'MITRE ATT&CK Tactics & Techniques', url: 'https://attack.mitre.org/tactics/enterprise/', type: 'Framework' },
    { label: 'MITRE D3FEND Countermeasure Knowledge Graph', url: 'https://d3fend.mitre.org/', type: 'Framework' },
    { label: 'CISA Known Exploited Vulnerabilities (KEV)', url: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog', type: 'Standard' },
  ],
  'SOC, SIEM & Detection': [
    { label: 'Sigma Generic Detection Rules Repository', url: 'https://github.com/SigmaHQ/sigma', type: 'Guide' },
    { label: 'Splunk Security & SPL Reference', url: 'https://docs.splunk.com/Documentation/Splunk/latest/SearchReference/', type: 'Documentation' },
    { label: 'Wazuh Official Documentation', url: 'https://documentation.wazuh.com/', type: 'Documentation' },
  ],
  'Digital Forensics & IR': [
    { label: 'NIST SP 800-61 Computer Security Incident Handling', url: 'https://csrc.nist.gov/publications/detail/sp/800-61/rev-2/final', type: 'Standard' },
    { label: 'RFC 3227 Evidence Collection Guidelines', url: 'https://datatracker.ietf.org/doc/html/rfc3227', type: 'Standard' },
    { label: 'Volatility 3 Memory Forensics Docs', url: 'https://volatility3.readthedocs.io/', type: 'Documentation' },
  ],
  'Wireless, Mobile & IoT/OT': [
    { label: 'OWASP Mobile Application Security (MASVS)', url: 'https://mas.owasp.org/', type: 'Standard' },
    { label: 'NIST SP 800-82 ICS / OT Security Guide', url: 'https://csrc.nist.gov/publications/detail/sp/800-82/rev-3/final', type: 'Standard' },
    { label: 'Wi-Fi Alliance WPA3 Specification Overview', url: 'https://www.wi-fi.org/discover-wi-fi/security', type: 'Documentation' },
  ],
  'Social Engineering & Human Risk': [
    { label: 'NIST Phishing Resistance & Awareness (SP 800-50)', url: 'https://csrc.nist.gov/publications/detail/sp/800-50/rev-1/final', type: 'Guide' },
    { label: 'CISA Phishing Guidance & Reporting', url: 'https://www.cisa.gov/secure-our-world/recognize-and-report-phishing', type: 'Guide' },
    { label: 'MITRE ATT&CK Phishing (T1566)', url: 'https://attack.mitre.org/techniques/T1566/', type: 'Framework' },
  ],
  'Vulnerability Management': [
    { label: 'MITRE CVE Program', url: 'https://www.cve.org/', type: 'Standard' },
    { label: 'NIST National Vulnerability Database (NVD)', url: 'https://nvd.nist.gov/', type: 'Documentation' },
    { label: 'FIRST CVSS v4.0 & EPSS Specifications', url: 'https://www.first.org/cvss/', type: 'Standard' },
  ],
  'Governance, Risk & Compliance': [
    { label: 'ISO/IEC 27001 Information Security Overview', url: 'https://www.iso.org/standard/27001', type: 'Standard' },
    { label: 'NIST Risk Management Framework (RMF)', url: 'https://csrc.nist.gov/projects/risk-management', type: 'Framework' },
    { label: 'AICPA SOC 2 Trust Services Criteria', url: 'https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2', type: 'Standard' },
  ],
  'AI, Privacy & Emerging Tech': [
    { label: 'OWASP Top 10 for LLM Applications', url: 'https://genai.owasp.org/', type: 'Standard' },
    { label: 'NIST AI Risk Management Framework (AI RMF)', url: 'https://www.nist.gov/itl/ai-risk-management-framework', type: 'Framework' },
    { label: 'C2PA Content Provenance Specification', url: 'https://c2pa.org/', type: 'Standard' },
  ],
};

function selectRelevantTools(topic: CatalogTopic): SecurityTool[] {
  const hay = `${topic.id} ${topic.title} ${topic.summary} ${topic.keyTerms.join(' ')} ${topic.domain}`.toLowerCase();
  const scored = SECURITY_TOOLS.map((tool) => {
    let score = 0;
    const tName = tool.name.toLowerCase();
    if (hay.includes(tool.id.replace(/-/g, ' ')) || hay.includes(tName.split(' ')[0])) score += 8;
    if (tool.roles.includes(topic.roleId)) score += 3;

    if (/recon|osint|footprint|dns|whois|domain/.test(hay) && ['whois-dig', 'amass', 'theharvester', 'recon-ng'].includes(tool.id)) score += 7;
    if (/scan|port|nmap|network/.test(hay) && ['nmap', 'netcat', 'tcpdump', 'wireshark'].includes(tool.id)) score += 7;
    if (/enumerat|smb|ldap|snmp|banner/.test(hay) && ['enum4linux-smb', 'netcat', 'nmap', 'nikto', 'searchsploit'].includes(tool.id)) score += 7;
    if (/password|hash|crack|auth|login|credential/.test(hay) && ['john-the-ripper', 'hashcat', 'hydra'].includes(tool.id)) score += 7;
    if (/privilege|system hack|linux|windows|sudo|suid|kernel/.test(hay) && ['linpeas-winpeas', 'osquery', 'wazuh', 'sysmon'].includes(tool.id)) score += 6;
    if (/active directory|kerberos|bloodhound|ntlm|dcsync/.test(hay) && ['bloodhound', 'sysmon', 'splunk-elastic', 'mitre-attack'].includes(tool.id)) score += 7;
    if (/sql|xss|csrf|ssrf|xxe|web|api|cookie|jwt|owasp|upload|path|command inject/.test(hay) && ['burp-suite', 'owasp-zap', 'ffuf', 'gobuster', 'sqlmap', 'semgrep'].includes(tool.id)) score += 7;
    if (/tls|ssl|https|crypto|encrypt|pki|cert|hash/.test(hay) && ['openssl', 'wireshark', 'cyberchef'].includes(tool.id)) score += 7;
    if (/cloud|aws|azure|gcp|docker|kubernetes|container|iac|terraform|supply chain|sbom|secret|devsecops/.test(hay) && ['trivy', 'gitleaks', 'prowler', 'semgrep', 'osquery'].includes(tool.id)) score += 7;
    if (/siem|splunk|spl|sentinel|elastic|wazuh|soc|log|alert|detect|hunt/.test(hay) && ['splunk-elastic', 'wazuh', 'sysmon', 'osquery', 'suricata', 'zeek'].includes(tool.id)) score += 7;
    if (/forensic|memory|disk|incident|malware|ransomware|rootkit|pcap|reverse/.test(hay) && ['volatility', 'cyberchef', 'wireshark', 'tcpdump', 'zeek'].includes(tool.id)) score += 7;
    if (/mitre|grc|risk|iso|nist|cis|audit|law|policy|threat model/.test(hay) && ['mitre-attack', 'prowler', 'trivy', 'osquery'].includes(tool.id)) score += 6;
    if (/wireless|wifi|wpa|bluetooth|iot|ics|scada|ot|packet|arp|dhcp|routing/.test(hay) && ['wireshark', 'tcpdump', 'nmap', 'suricata', 'zeek'].includes(tool.id)) score += 6;

    return { tool, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 3).map((s) => s.tool);
}

function buildSampleOutput(topic: CatalogTopic, primaryTool: SecurityTool): { output: string; notes: string[] } {
  if (primaryTool.id === 'nmap') {
    return {
      output: `$ nmap -sV -T3 -p 22,80,443 192.168.56.10
Starting Nmap 7.94 ( https://nmap.org )
Nmap scan report for lab-host.local (192.168.56.10)
Host is up (0.00042s latency).

PORT    STATE  SERVICE  VERSION
22/tcp  open   ssh      OpenSSH 8.9p1 Ubuntu
80/tcp  open   http     nginx 1.24.0
443/tcp open   ssl/http nginx 1.24.0

Service detection performed. Please report any incorrect results.`,
      notes: [
        'Each `open` line confirms a live TCP service accepting connections on the authorized lab IP.',
        'Banner versions help defenders verify patch posture against CISA KEV and vendor advisories.',
        'Any unexpected open port should be cross-checked against documented firewall rules and closed if unused.',
      ],
    };
  }
  if (primaryTool.id === 'wireshark' || primaryTool.id === 'tcpdump' || primaryTool.id === 'zeek') {
    return {
      output: `$ tcpdump -i lo -nn -c 4 port 53
12:14:03.118421 IP 127.0.0.1.54218 > 127.0.0.1.53: 48291+ A? lab.local. (27)
12:14:03.119004 IP 127.0.0.1.53 > 127.0.0.1.54218: 48291* 1/0/0 A 192.168.56.10 (43)
12:14:03.241090 IP 127.0.0.1.54219 > 127.0.0.1.53: 11204+ TXT? _dmarc.lab.local. (34)
12:14:03.241882 IP 127.0.0.1.53 > 127.0.0.1.54219: 11204* 1/0/0 TXT "v=DMARC1; p=reject" (72)`,
      notes: [
        'Timestamps in UTC let investigators correlate wire packets directly with SIEM and firewall logs.',
        'Query IDs (`48291`) pair each outbound lookup cleanly with its authoritative response.',
        'Unexpected external destinations, long high-entropy names, or plaintext credentials merit immediate review.',
      ],
    };
  }
  if (primaryTool.id === 'openssl') {
    return {
      output: `$ openssl s_client -connect your-domain.example:443 </dev/null 2>/dev/null | openssl x509 -noout -dates -issuer
notBefore=Nov  1 00:00:00 2026 GMT
notAfter=Jan 30 23:59:59 2027 GMT
issuer=C = US, O = Let's Encrypt, CN = R10`,
      notes: [
        '`notBefore` and `notAfter` verify certificate validity window—alert automatically 14+ days before expiry.',
        'Confirm `issuer` matches an expected trusted CA declared in your DNS CAA records.',
        'Combine with `-tls1_1` checks to verify deprecated weak protocols are cleanly rejected.',
      ],
    };
  }
  if (primaryTool.id === 'trivy' || primaryTool.id === 'gitleaks' || primaryTool.id === 'semgrep') {
    return {
      output: `$ trivy fs --severity HIGH,CRITICAL .
package-lock.json (npm)
Total: 1 (HIGH: 1, CRITICAL: 0)

┌──────────┬────────────────┬──────────┬───────────────────┬───────────────┐
│ Library  │ Vulnerability  │ Severity │ Installed Version │ Fixed Version │
├──────────┼────────────────┼──────────┼───────────────────┼───────────────┤
│ example  │ CVE-2025-0001  │ HIGH     │ 1.2.3             │ 1.2.4         │
└──────────┴────────────────┴──────────┴───────────────────┴───────────────┘`,
      notes: [
        'Focus triage immediately on reachable `CRITICAL` and `HIGH` findings with available fixed versions.',
        'Cross-check CVE identifiers against CISA KEV to prioritize actively exploited vulnerabilities first.',
        'Always verify `--redact` is enabled in secret-scanning CI logs so raw tokens never leak.',
      ],
    };
  }
  return {
    output: `# Authorized Lab Verification Snapshot — ${topic.title}
[Tool]   ${primaryTool.name}
[Target] lab-host.local (192.168.56.10) — Authorized Scope Only
[Status] OK · Baseline check completed cleanly

KEY CHECKS:
  [+] Control baseline verified against ${topic.keyTerms[0] || 'policy requirements'}
  [+] Telemetry logging active and shipping off-host in UTC
  [!] Review: verify ${topic.keyTerms[1] || 'least-privilege configuration'} before production rollout`,
    notes: [
      'Always compare live output against documented security baselines and change-management tickets.',
      'Confirm alerts triggered by lab checks actually appear inside centralized SIEM/EDR dashboards.',
      'Save redacted verification outputs with UTC timestamps as repeatable audit and retest evidence.',
    ],
  };
}

function resolveLinks(topic: CatalogTopic): { prerequisites: CatalogTopic[]; relatedTopics: CatalogTopic[] } {
  const sameDomain = CATALOG_TOPICS.filter((c) => c.id !== topic.id && c.domain === topic.domain);
  const crossDomain = CATALOG_TOPICS.filter(
    (c) =>
      c.id !== topic.id &&
      c.domain !== topic.domain &&
      c.domains.some((d) => topic.domains.includes(d))
  );

  // Prerequisites: prefer foundational/beginner items in the same domain or core fundamentals
  const corePrereqs = ['computer-fundamentals', 'networking-fundamentals', 'linux-fundamentals', 'osi-model', 'http-and-https']
    .map((id) => CATALOG_TOPICS.find((c) => c.id === id))
    .filter((c): c is CatalogTopic => Boolean(c && c.id !== topic.id));

  const domainBeginners = sameDomain.filter((c) => c.level === 'Beginner');
  const prereqPool = topic.level === 'Beginner' ? corePrereqs : [...domainBeginners, ...corePrereqs];
  const uniquePrereqs = Array.from(new Map(prereqPool.map((p) => [p.id, p])).values()).slice(0, 4);

  // Related: keyword overlap first, then same domain, then cross-domain
  const keywords = new Set(
    `${topic.title} ${topic.keyTerms.join(' ')}`
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length > 3)
  );
  const rankedRelated = [...sameDomain, ...crossDomain]
    .filter((c) => !uniquePrereqs.some((p) => p.id === c.id))
    .map((c) => {
      const words = `${c.title} ${c.keyTerms.join(' ')}`.toLowerCase();
      let overlap = c.domain === topic.domain ? 2 : 0;
      for (const kw of keywords) {
        if (words.includes(kw)) overlap += 3;
      }
      return { item: c, overlap };
    })
    .sort((a, b) => b.overlap - a.overlap);

  const relatedTopics = Array.from(
    new Map(rankedRelated.map((r) => [r.item.id, r.item])).values()
  ).slice(0, 6);

  return { prerequisites: uniquePrereqs, relatedTopics };
}

function parseParameterRows(commands: (ToolCommand & { toolName: string })[]): { flag: string; meaning: string; toolName: string }[] {
  const rows: { flag: string; meaning: string; toolName: string }[] = [];
  for (const cmd of commands.slice(0, 6)) {
    const parts = cmd.flags.split(';').map((s) => s.trim()).filter(Boolean);
    for (const part of parts) {
      const match = part.match(/^(-{1,2}[a-zA-Z0-9_-]+(?:=[^\s]+)?|[A-Za-z0-9_.:/\[\]-]+)\s+(.+)$/);
      if (match) {
        rows.push({ flag: match[1], meaning: match[2], toolName: cmd.toolName });
      } else {
        rows.push({ flag: 'syntax', meaning: part, toolName: cmd.toolName });
      }
    }
  }
  return rows.slice(0, 10);
}

export function buildFullTopicPage(topic: CatalogTopic): FullTopicPageData {
  const idx = CATALOG_TOPICS.findIndex((c) => c.id === topic.id);
  const prevTopic = idx > 0 ? CATALOG_TOPICS[idx - 1] : undefined;
  const nextTopic = idx >= 0 && idx < CATALOG_TOPICS.length - 1 ? CATALOG_TOPICS[idx + 1] : undefined;

  const { prerequisites, relatedTopics } = resolveLinks(topic);
  const tools = selectRelevantTools(topic);
  const primaryTool = tools[0];

  const installInstructions: TopicInstallInfo[] = tools.map((t) => ({
    toolName: t.name,
    command: TOOL_INSTALL_MAP[t.id]?.command || `See official docs for ${t.name}`,
    note: TOOL_INSTALL_MAP[t.id]?.note || t.ethicsReminder,
  }));

  const commands: (ToolCommand & { toolName: string })[] = tools.flatMap((t) =>
    (t.commands || [{ stage: 'Baseline', command: t.safeCommand, purpose: t.safeCommandLabel, flags: 'Authorized lab usage' }])
      .slice(0, 3)
      .map((c) => ({ ...c, toolName: t.name }))
  );

  const parameterRows = parseParameterRows(commands);
  const sample = buildSampleOutput(topic, primaryTool);

  const terminology = [
    ...topic.keyTerms.map((term) => ({
      term,
      explanation: `Core concept directly supporting how ${topic.title} operates, is assessed safely, or is defended in production.`,
    })),
    {
      term: 'Authorized Scope',
      explanation: 'Explicit written permission (Rules of Engagement) defining exact systems, IPs, and safe windows for testing.',
    },
    {
      term: 'Defense in Depth',
      explanation: 'Layering preventative, detective, and recovery controls so a single failure never compromises the full system.',
    },
  ];

  const typesAndClassifications = [
    { name: `Foundational / Architecture View`, detail: `Understanding how ${topic.title} fits inside ${topic.domain} and interacts with adjacent trust boundaries.` },
    { name: `Track Classification: ${topic.track}`, detail: `Primary discipline focus aligned with ${topic.roleId.replace(/-/g, ' ')} workflows at the ${topic.level} tier.` },
    { name: `Multi-Domain Overlap`, detail: `Also intersects with ${topic.domains.join(', ')} without duplicating content.` },
    { name: `Operational Scope`, detail: `Applies across preventive hardening, continuous detection telemetry, and incident recovery readiness.` },
  ];

  const architectureComponents = [
    { component: 'Entry / Interface Plane', role: `Where users, clients, or peers interact with ${topic.title} across a defined trust boundary.` },
    { component: 'Policy & Validation Gate', role: 'Enforces authentication, least-privilege authorization, input validation, and rate limits.' },
    { component: 'Core Processing Layer', role: `Executes ${topic.title} protocol, application, or system logic cleanly inside isolated privileges.` },
    { component: 'Telemetry & Audit Plane', role: 'Emits UTC-timestamped immutable logs into SIEM/EDR so defenders spot anomalies rapidly.' },
  ];

  const methodology = [
    { step: 'Define Scope & Authorization', detail: `Confirm written scope, lab isolation, or change-ticket approval before assessing ${topic.title}.` },
    { step: 'Inventory & Baseline', detail: `Catalog affected assets, versions, configurations, and key attributes (${topic.keyTerms.slice(0, 2).join(', ')}).` },
    { step: 'Inspect Controls & Architecture', detail: 'Review configurations, permissions, encryption, and trust boundaries against CIS/OWASP/NIST standards.' },
    { step: 'Validate Safely in Lab/Staging', detail: `Execute non-destructive checks using ${primaryTool.name} inside isolated environments with bounded rates.` },
    { step: 'Verify Detection Telemetry', detail: 'Confirm expected alerts and logs actually reach your central SIEM/EDR timeline cleanly.' },
    { step: 'Remediate & Retest', detail: 'Apply root-cause fixes, record permanent regression checks, and confirm closure.' },
  ];

  const realWorldScenarios = [
    {
      title: `Preventing Drift in Production`,
      narrative: `During routine quarterly review, an engineering team discovers ${topic.title} drifted from baseline on a newly launched staging cluster. Catching it before launch avoids customer exposure.`,
    },
    {
      title: `SOC Triage & Purple-Team Validation`,
      narrative: `Defenders run a harmless controlled test of ${topic.title} inside a lab host to verify SIEM correlation rules fire accurately with actionable owner context.`,
    },
  ];

  const practicalLabs = [
    {
      title: `Lab 1: Safe Baseline Inspection (${topic.title})`,
      environment: 'Local isolated VM / Docker container (host-only network, zero internet targets)',
      steps: [
        'Take a clean VM snapshot before starting so you can revert instantly afterward.',
        `Install or open ${primaryTool.name} inside your isolated lab machine.`,
        `Run the first safe command shown in Section 14 against \`127.0.0.1\` or \`192.168.56.10\`.`,
        'Document observed output, version banners, and potential misconfigurations in structured notes.',
      ],
    },
    {
      title: `Lab 2: Hardening & Verification Check`,
      environment: 'Same isolated lab host + local log viewer',
      steps: [
        `Apply one defensive control from Section 22 related to ${topic.keyTerms[0] || topic.title}.`,
        'Re-run the inspection check and compare before/after outputs side by side.',
        'Confirm log events record UTC timestamps, acting user, and pass/fail status cleanly.',
      ],
    },
  ];

  const references = DOMAIN_REFERENCES[topic.domain] || DOMAIN_REFERENCES['Fundamentals & Principles'];

  return {
    topic,
    initialDeepExplanation: getDeepExplanation(topic.id),
    definition: topic.summary,
    fundamentals: [
      topic.readableText,
      `Within the ${topic.domain} domain, ${topic.title} sits at the ${topic.level} tier and supports ${topic.track.toLowerCase()} workflows.`,
      `Mastering the core vocabulary (${topic.keyTerms.join(', ')}) helps engineers, testers, and leaders discuss risk using identical facts.`,
    ],
    whyImportant: [
      `Prevents common real-world exposure: ${topic.attackView}`,
      `Directly guides practical defense: ${topic.defenseView}`,
      'Builds transferable literacy connecting hands-on tooling with clear executive risk decisions.',
    ],
    prerequisites,
    terminology,
    typesAndClassifications,
    internalWorking: [
      `Every ${topic.title} workflow starts at a clear trust boundary where inputs, identities, or packets enter a controlled system.`,
      'Policy and cryptographic checks determine whether the request is permitted, logged, transformed, or rejected safely.',
      'Centralized observability captures outcomes immutably—enabling post-incident reconstruction, compliance audits, and continuous tuning.',
    ],
    architectureComponents,
    methodology,
    realWorldScenarios,
    relatedTopics,
    tools,
    installInstructions,
    commands,
    parameterRows,
    sampleOutput: sample.output,
    outputInterpretation: sample.notes,
    practicalLabs,
    exercises: [
      `Explain ${topic.title} in two plain sentences to a non-technical colleague with zero jargon.`,
      `Draw the trust boundary for ${topic.title} and highlight two places where validation or MFA is mandatory.`,
      `Compare one command flag from ${primaryTool.name} and explain what changes if you omit it.`,
      `Write one short SIEM detection hypothesis describing an anomalous ${topic.title} event.`,
    ],
    attackTechniques: [
      topic.attackView,
      `Common assessment focus checks misconfigured defaults, weak permissions, missing logging, and stale legacy protocols tied to ${topic.title}.`,
      'Remember: perform validation exclusively against owned labs or written authorized scopes.',
    ],
    detectionMethods: [
      `Centralize relevant auth, process, network, or cloud audit logs off-host in UTC time.`,
      `Monitor sudden configuration drift, permission changes, or anomalous spikes tied to ${topic.keyTerms.slice(0, 2).join(' and ')}.`,
      'Validate every new alert periodically using harmless controlled simulations to prevent silent broken rules.',
    ],
    preventionMitigation: [
      topic.defenseView,
      'Follow default-deny boundaries, least privilege, automated patching, and verified immutable backups.',
      'Automate checks inside CI/CD, IaC templates, or MDM baselines so security stays consistent at scale.',
    ],
    industryUseCases: [
      { sector: 'Finance & Banking', usage: `Enforces strict auditability, fraud controls, and regulatory resilience around ${topic.title}.` },
      { sector: 'Healthcare & Life Sciences', usage: 'Protects patient safety and sensitive ePHI privacy while keeping clinical availability high.' },
      { sector: 'Cloud SaaS & Technology', usage: 'Automates scalable secure defaults across rapid CI/CD releases and multi-tenant APIs.' },
      { sector: 'Critical Infrastructure / OT', usage: 'Prioritizes human safety, passive monitoring, and clean IT/OT zone separation.' },
    ],
    commonMistakes: [
      `Relying on obscurity or hidden names instead of real cryptographic and authorization controls around ${topic.title}.`,
      'Enabling alerts without tuning false positives or documenting crisp analyst triage steps.',
      'Fixing a single visible instance while leaving sibling endpoints, legacy versions, or cloud accounts untouched.',
      'Skipping retest verification or failing to automate regression checks after remediation.',
    ],
    troubleshooting: [
      { issue: 'Tool returns connection refused or timeout inside lab', fix: 'Verify the target lab VM IP, host-only adapter routing, and whether the intended service daemon is running locally.' },
      { issue: 'Expected log events do not appear in SIEM', fix: 'Check local agent heartbeat, audit policy settings, TLS forwarder connectivity, and UTC clock alignment.' },
      { issue: 'High false-positive noise after deploying a guardrail', fix: 'Start in audit/report-only mode, review top benign triggers, and scope narrow documented exceptions.' },
    ],
    advancedConcepts: [
      `Automating continuous drift validation for ${topic.title} across ephemeral cloud and container fleets.`,
      `Mapping ${topic.title} controls simultaneously to MITRE ATT&CK detections and MITRE D3FEND countermeasures.`,
      'Balancing zero-trust security rigor with low-friction human workflows so teams adopt controls enthusiastically.',
    ],
    interviewQuestions: [
      {
        level: 'Foundational',
        question: `In plain language, what is ${topic.title} and why do organizations care about it?`,
        answer: `${topic.summary} ${topic.defenseView}`,
      },
      {
        level: 'Intermediate',
        question: `How would an authorized tester or auditor evaluate ${topic.title} safely?`,
        answer: `Confirm written scope first, inventory assets, then run targeted read-only or lab-isolated checks using ${primaryTool.name}. ${topic.attackView}`,
      },
      {
        level: 'Senior / Scenario',
        question: `If you detected a weakness in ${topic.title} across 200 production hosts, how would you prioritize and fix it?`,
        answer: 'Verify internet reachability and active exploitation (CISA KEV) first, contain exposed crown jewels immediately, deploy systemic fixes via automation/IaC, validate SIEM alerting, and track verified closure.',
      },
    ],
    quiz: [
      {
        question: `Which statement best describes ${topic.title}?`,
        options: [
          topic.summary,
          'A visual UI styling convention used only for marketing pages.',
          'A method for running unauthorized scans against public third-party networks.',
          'A hardware-only cable standard unrelated to software or identities.',
        ],
        correctIndex: 0,
        rationale: `${topic.title}: ${topic.summary}`,
      },
      {
        question: `Which action represents the strongest defensive approach for ${topic.title}?`,
        options: [
          'Hide configuration names and disable security logging to reduce noise.',
          topic.defenseView,
          'Grant every user permanent administrator permissions for convenience.',
          'Skip patching and retesting after changes deploy to production.',
        ],
        correctIndex: 1,
        rationale: `Strong defense prioritizes systemic prevention and visibility: ${topic.defenseView}`,
      },
      {
        question: `Before running active ${primaryTool.name} checks against any target, what must always exist?`,
        options: [
          'A screenshot shared on a public forum.',
          'Explicit written authorization / Rules of Engagement defining exact scope.',
          'Disabled endpoint logging on target servers.',
          'Default factory credentials left active.',
        ],
        correctIndex: 1,
        rationale: 'Ethical hacking and authorized auditing strictly require written scope approval and respect safe testing boundaries.',
      },
    ],
    practicalAssessment: [
      `Accurately explain ${topic.title} and its key terms (${topic.keyTerms.slice(0, 3).join(', ')}) without reading notes.`,
      `Run a safe baseline inspection with ${primaryTool.name} strictly inside an isolated lab environment.`,
      'Interpret sample output accurately and distinguish healthy defaults from genuine risks.',
      'Implement and verify at least one concrete hardening control plus corresponding log visibility.',
      'Write a concise half-page remediation summary suitable for both engineers and leadership.',
    ],
    references,
    prevTopic,
    nextTopic,
  };
}
