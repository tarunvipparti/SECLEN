import { RoleId } from '@/lib/types';

export type EncyclopediaDomain =
  | 'Fundamentals & Principles'
  | 'Network & Protocol Security'
  | 'Web Application Security'
  | 'Ethical Hacking & Recon'
  | 'System & Endpoint Security'
  | 'Active Directory & Identity'
  | 'Cloud & Container Security'
  | 'DevSecOps & Secure Coding'
  | 'Cryptography & PKI'
  | 'Malware & Threat Intelligence'
  | 'SOC, SIEM & Detection'
  | 'Digital Forensics & IR'
  | 'Wireless, Mobile & IoT/OT'
  | 'Social Engineering & Human Risk'
  | 'Vulnerability Management'
  | 'Governance, Risk & Compliance'
  | 'AI, Privacy & Emerging Tech';

export type DifficultyLevel = 'Foundational' | 'Intermediate' | 'Advanced';

export type TopicTrack = 'Offensive' | 'Defensive' | 'Engineering' | 'Governance';
export type TopicLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Professional';

export interface EncyclopediaEntry {
  id: string;
  title: string;
  domain: EncyclopediaDomain;
  roleId: RoleId;
  difficulty: DifficultyLevel;
  summary: string;
  readableText: string;
  attackView: string;
  defenseView: string;
  keyTerms: string[];
  studioTopicId?: string;
}

export const ENCYCLOPEDIA_DOMAINS: EncyclopediaDomain[] = [
  'Fundamentals & Principles',
  'Network & Protocol Security',
  'Web Application Security',
  'Ethical Hacking & Recon',
  'System & Endpoint Security',
  'Active Directory & Identity',
  'Cloud & Container Security',
  'DevSecOps & Secure Coding',
  'Cryptography & PKI',
  'Malware & Threat Intelligence',
  'SOC, SIEM & Detection',
  'Digital Forensics & IR',
  'Wireless, Mobile & IoT/OT',
  'Social Engineering & Human Risk',
  'Vulnerability Management',
  'Governance, Risk & Compliance',
  'AI, Privacy & Emerging Tech',
];

export type RawTuple = [
  id: string,
  title: string,
  roleId: RoleId,
  difficulty: DifficultyLevel,
  summary: string,
  readableText: string,
  attackView: string,
  defenseView: string,
  keyTerms: string[],
  studioTopicId?: string
];

export function mapDomain(domain: EncyclopediaDomain, rows: RawTuple[]): EncyclopediaEntry[] {
  return rows.map(
    ([id, title, roleId, difficulty, summary, readableText, attackView, defenseView, keyTerms, studioTopicId]) => ({
      id,
      title,
      domain,
      roleId,
      difficulty,
      summary,
      readableText,
      attackView,
      defenseView,
      keyTerms,
      studioTopicId,
    })
  );
}
