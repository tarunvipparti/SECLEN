import { ENCYCLOPEDIA_DOMAINS, EncyclopediaDomain, EncyclopediaEntry, TopicLevel, TopicTrack } from './types';
import { RoleId } from '@/lib/types';
import { PART1_ENTRIES } from './part1-foundations-network';
import { PART2_ENTRIES } from './part2-web-pentest';
import { PART3_ENTRIES } from './part3-system-identity';
import { PART4_ENTRIES } from './part4-cloud-appsec';
import { PART5_ENTRIES } from './part5-crypto-malware';
import { PART6_ENTRIES } from './part6-soc-forensics';
import { PART7_ENTRIES } from './part7-wireless-human';
import { PART8_ENTRIES } from './part8-grc-emerging';
import { PART9_ENTRIES } from './part9-fundamentals-protocols';
import { PART10_ENTRIES } from './part10-hacking-vuln-web';
import { PART11_ENTRIES } from './part11-cloud-soc-emerging';
import { PART12_ENTRIES } from './part12-bugbounty-roles';

export type { EncyclopediaDomain, EncyclopediaEntry, TopicLevel, TopicTrack };
export { ENCYCLOPEDIA_DOMAINS };

export const ENCYCLOPEDIA_TOPICS: EncyclopediaEntry[] = [
  ...PART12_ENTRIES,
  ...PART9_ENTRIES,
  ...PART10_ENTRIES,
  ...PART11_ENTRIES,
  ...PART1_ENTRIES,
  ...PART2_ENTRIES,
  ...PART3_ENTRIES,
  ...PART4_ENTRIES,
  ...PART5_ENTRIES,
  ...PART6_ENTRIES,
  ...PART7_ENTRIES,
  ...PART8_ENTRIES,
];

export interface CatalogTopic extends EncyclopediaEntry {
  domains: EncyclopediaDomain[];
  roles: RoleId[];
  track: TopicTrack;
  level: TopicLevel;
}

function inferTrack(entry: EncyclopediaEntry): TopicTrack {
  const txt = `${entry.title} ${entry.domain}`.toLowerCase();
  if (entry.domain === 'Governance, Risk & Compliance') return 'Governance';
  if (
    entry.roleId === 'penetration-tester' ||
    entry.domain === 'Ethical Hacking & Recon' ||
    /\b(hacking|exploitation|recon|footprinting|osint|scanning|enumeration|cracking|red team|adversary|pivoting|post-exploitation|password attacks)\b/.test(txt)
  ) {
    return 'Offensive';
  }
  if (
    entry.roleId === 'cloud-appsec' ||
    entry.domain === 'DevSecOps & Secure Coding' ||
    entry.domain === 'Cloud & Container Security' ||
    entry.domain === 'Cryptography & PKI' ||
    entry.domain === 'AI, Privacy & Emerging Tech' ||
    /\b(architecture|secure coding|kernel|buffer|memory|reverse|fuzzing|devsecops|docker|kubernetes)\b/.test(txt)
  ) {
    return 'Engineering';
  }
  if (entry.roleId === 'grc-lead') return 'Governance';
  return 'Defensive';
}

function inferLevel(entry: EncyclopediaEntry): TopicLevel {
  const txt = `${entry.title} ${entry.id}`.toLowerCase();
  if (
    entry.difficulty === 'Advanced' &&
    /\b(kernel|dcsync|golden|ad-cs|post-quantum|homomorphic|ebpf|automotive|bgp|scada|zero-knowledge|exploit-dev|reverse-eng|rootkit|smuggling|race-conditions|soc-l3|adversary-emulation)\b/.test(txt)
  ) {
    return 'Professional';
  }
  if (entry.difficulty === 'Foundational') return 'Beginner';
  if (entry.difficulty === 'Intermediate') return 'Intermediate';
  return 'Advanced';
}

function inferSecondaryDomains(entry: EncyclopediaEntry): EncyclopediaDomain[] {
  const set = new Set<EncyclopediaDomain>([entry.domain]);
  const text = `${entry.title} ${entry.summary} ${entry.keyTerms.join(' ')}`.toLowerCase();

  if (/\b(kerberos|active directory|ldap|ntlm|dcsync|gmsa|sso|saml|oidc|oauth|mfa|passkey|iam)\b/.test(text)) {
    set.add('Active Directory & Identity');
  }
  if (/\b(sql|xss|csrf|ssrf|xxe|jwt|cors|csp|api|graphql|cookie|owasp|webhook)\b/.test(text)) {
    set.add('Web Application Security');
  }
  if (/\b(nmap|recon|osint|footprinting|scan|enumerat|pentest|red team|exploit|privilege escalation|pivot|lateral)\b/.test(text)) {
    set.add('Ethical Hacking & Recon');
  }
  if (/\b(siem|splunk|wazuh|sentinel|elastic|sysmon|event log|soc|alert|hunt|detection|sigma)\b/.test(text)) {
    set.add('SOC, SIEM & Detection');
  }
  if (/\b(forensic|volatility|pcap|timeline|incident|custody|evidence|ir |containment)\b/.test(text)) {
    set.add('Digital Forensics & IR');
  }
  if (/\b(aws|azure|gcp|google cloud|kubernetes|docker|container|terraform|serverless|s3|imds|cspm)\b/.test(text)) {
    set.add('Cloud & Container Security');
  }
  if (/\b(ci\/cd|sbom|slsa|supply chain|sast|dast|sca|semgrep|gitleaks|trivy|secure coding)\b/.test(text)) {
    set.add('DevSecOps & Secure Coding');
  }
  if (/\b(tls|ssl|aes|rsa|ecc|hash|hmac|sha-256|argon2|bcrypt|pki|certificate|key |crypto|quantum)\b/.test(text)) {
    set.add('Cryptography & PKI');
  }
  if (/\b(cve|cwe|cpe|cvss|nvd|vuln|patch|kev|epss|fuzz)\b/.test(text)) {
    set.add('Vulnerability Management');
  }
  if (/\b(malware|ransomware|rootkit|trojan|infostealer|yara|ioc|mitre|threat intel|botnet)\b/.test(text)) {
    set.add('Malware & Threat Intelligence');
  }
  if (/\b(wifi|wi-fi|wpa|bluetooth|ble|iot|ics|scada|ot |automotive|android|ios|mobile|firmware|embedded)\b/.test(text)) {
    set.add('Wireless, Mobile & IoT/OT');
  }
  if (/\b(phish|social|pretext|bec|vishing|smishing|deepfake|human|awareness)\b/.test(text)) {
    set.add('Social Engineering & Human Risk');
  }
  if (/\b(iso|nist|soc 2|pci|gdpr|hipaa|cis |risk|audit|compliance|governance|law|ethics|privacy)\b/.test(text)) {
    set.add('Governance, Risk & Compliance');
  }
  if (/\b(ai |llm|prompt|machine learning|model|rag|blockchain|smart contract)\b/.test(text)) {
    set.add('AI, Privacy & Emerging Tech');
  }
  if (/\b(dns|dhcp|arp|tcp|udp|vlan|bgp|ospf|firewall|ids|ips|vpn|proxy|ssh|smb|rdp|snmp|smtp)\b/.test(text)) {
    set.add('Network & Protocol Security');
  }
  if (/\b(windows|linux|macos|kernel|sudo|suid|registry|edr|hardening|system hacking|systemd)\b/.test(text)) {
    set.add('System & Endpoint Security');
  }

  return Array.from(set);
}

function inferRoles(entry: EncyclopediaEntry): RoleId[] {
  const set = new Set<RoleId>([entry.roleId]);
  const text = `${entry.id} ${entry.title} ${entry.domain} ${entry.summary} ${entry.keyTerms.join(' ')}`.toLowerCase();

  if (/\b(bug bounty|idor|bola|ssrf|xss|cross-site|sql injection|csrf|xxe|cors|open redirect|oauth|graphql|race condition|request smuggling|business logic|subdomain takeover|account takeover|responsible disclosure|vdp|safe harbor|path traversal|file upload|reconnaissance|osint|api hacking|web application|owasp)\b/.test(text)) {
    set.add('bug-bounty-hunter');
  }
  if (/\b(red team|adversary emulation|lateral movement|pivoting|tunneling|post-exploitation|persistence|covering tracks|anti-forensics|kerberoast|dcsync|phishing|social engineering|exploitation|privilege escalation|purple team)\b/.test(text)) {
    set.add('red-team-operator');
  }
  if (/\b(buffer overflow|memory corruption|fuzzing|reverse engineering|exploit development|vulnerability research|cve|cwe|cpe|cvss|nvd|source code analysis|kernel exploitation|rop|heap|stack|binary)\b/.test(text)) {
    set.add('exploit-researcher');
  }
  if (/\b(threat hunting|hunt|living off the land|lotl|sysmon|beacon|anomaly|baseline|zeek|edr|purple team|persistence detection)\b/.test(text)) {
    set.add('threat-hunter');
  }
  if (/\b(incident response|forensic|disk forensic|memory forensic|network forensic|volatility|pcap|chain of custody|timeline|containment|eradication|breach|ransomware|post-incident|evidence)\b/.test(text)) {
    set.add('incident-responder');
  }
  if (/\b(malware|ransomware|rootkit|trojan|botnet|infostealer|static malware|dynamic malware|sandbox|yara|reverse engineering|unpacking|packer|loader|dropper)\b/.test(text)) {
    set.add('malware-analyst');
  }
  if (/\b(siem|splunk|spl|wazuh|elastic|sentinel|sigma|detection engineering|correlation|alert|kql|tuning|log analysis|windows event|sysmon|use case)\b/.test(text)) {
    set.add('detection-engineer');
  }
  if (/\b(threat intelligence|ioc|mitre att&ck|mitre d3fend|ttp|stix|taxii|diamond model|kill chain|apt|threat actor|osint|campaign|feed)\b/.test(text)) {
    set.add('threat-intel-analyst');
  }
  if (/\b(active directory|kerberos|ldap|ntlm|dcsync|gmsa|iam|sso|saml|oidc|oauth|mfa|passkey|pam|privileged access|rbac|abac|identity|federation|entra|zero trust)\b/.test(text)) {
    set.add('iam-engineer');
  }
  if (/\b(devsecops|ci\/cd|sbom|slsa|supply chain|sast|dast|sca|semgrep|gitleaks|trivy|docker|kubernetes|container|iac|terraform|gitops|pipeline|artifact|secure coding)\b/.test(text)) {
    set.add('devsecops-engineer');
  }
  if (/\b(security architecture|zero trust|threat modeling|stride|defense in depth|segmentation|pki|cryptography|tls|encryption|hsm|microsegmentation|design|trust boundary)\b/.test(text)) {
    set.add('security-architect');
  }
  if (/\b(mobile|android|ios|wireless|wi-fi|wifi|wpa|bluetooth|ble|iot|embedded|firmware|ot |ics|scada|automotive|can bus|zigbee|rf |hardware)\b/.test(text)) {
    set.add('iot-ot-security');
  }
  if (/\b(ai |llm|prompt injection|machine learning|model|rag|data poisoning|adversarial|deepfake|generative|ai rmf|owasp llm|guardrail|agentic)\b/.test(text)) {
    set.add('ai-security-engineer');
  }
  if (/\b(pentest|penetration|footprinting|scanning|port scanning|enumeration|system hacking|password|privilege escalation|exploitation|network hacking|wireless hacking)\b/.test(text)) {
    set.add('penetration-tester');
  }
  if (/\b(soc |soc l1|soc l2|soc l3|triage|alert|log|siem|edr|endpoint|phish|containment|monitoring)\b/.test(text)) {
    set.add('soc-analyst');
  }
  if (/\b(aws|azure|gcp|google cloud|cloud|serverless|s3|imds|api|owasp|web|cookie|jwt|csrf|ssrf|sql|xss)\b/.test(text)) {
    set.add('cloud-appsec');
  }
  if (/\b(iso 27001|nist|cis |soc 2|pci|gdpr|hipaa|grc|risk|audit|compliance|governance|law|ethics|privacy|policy|board|vendor)\b/.test(text)) {
    set.add('grc-lead');
  }
  if (/\b(network|osi|tcp|udp|ip |subnet|routing|switching|dns|dhcp|arp|vpn|firewall|ids|ips|proxy|ssh|ftp|smtp|snmp|smb|rdp|bgp|vlan)\b/.test(text)) {
    set.add('network-engineer');
  }

  return Array.from(set);
}

export const CATALOG_TOPICS: CatalogTopic[] = ENCYCLOPEDIA_TOPICS.map((entry) => ({
  ...entry,
  domains: inferSecondaryDomains(entry),
  roles: inferRoles(entry),
  track: inferTrack(entry),
  level: inferLevel(entry),
}));

export const CATALOG_BY_ID: Record<string, CatalogTopic> = CATALOG_TOPICS.reduce<
  Record<string, CatalogTopic>
>((acc, item) => {
  acc[item.id] = item;
  return acc;
}, {});

export const ENCYCLOPEDIA_COUNT_BY_DOMAIN: Record<string, number> =
  CATALOG_TOPICS.reduce<Record<string, number>>((acc, entry) => {
    for (const d of entry.domains) {
      acc[d] = (acc[d] || 0) + 1;
    }
    return acc;
  }, {});

export const ROLE_COUNTS: Record<RoleId, number> = CATALOG_TOPICS.reduce<Record<RoleId, number>>(
  (acc, entry) => {
    for (const r of entry.roles) {
      acc[r] = (acc[r] || 0) + 1;
    }
    return acc;
  },
  {
    'soc-analyst': 0,
    'penetration-tester': 0,
    'network-engineer': 0,
    'cloud-appsec': 0,
    'grc-lead': 0,
    'bug-bounty-hunter': 0,
    'red-team-operator': 0,
    'threat-hunter': 0,
    'incident-responder': 0,
    'malware-analyst': 0,
    'detection-engineer': 0,
    'threat-intel-analyst': 0,
    'iam-engineer': 0,
    'devsecops-engineer': 0,
    'security-architect': 0,
    'exploit-researcher': 0,
    'iot-ot-security': 0,
    'ai-security-engineer': 0,
  }
);

export const TRACK_COUNTS: Record<TopicTrack, number> = CATALOG_TOPICS.reduce<
  Record<TopicTrack, number>
>(
  (acc, t) => {
    acc[t.track] += 1;
    return acc;
  },
  { Offensive: 0, Defensive: 0, Engineering: 0, Governance: 0 }
);

export const LEVEL_COUNTS: Record<TopicLevel, number> = CATALOG_TOPICS.reduce<
  Record<TopicLevel, number>
>(
  (acc, t) => {
    acc[t.level] += 1;
    return acc;
  },
  { Beginner: 0, Intermediate: 0, Advanced: 0, Professional: 0 }
);

export function getCatalogTopicBySlug(slug: string): CatalogTopic | undefined {
  return CATALOG_BY_ID[slug];
}
