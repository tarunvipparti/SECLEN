import { DEFENSE_TOPICS } from './topics-defense';
import { EXTRA_DEFENSE_TOPICS } from './topics-extra-defense';
import { OFFENSE_CLOUD_TOPICS } from './topics-offense-cloud';
import { EXTRA_OFFENSE_TOPICS } from './topics-extra-offense';
import { CEH_TOPICS_PART1 } from './topics-ceh-part1';
import { CEH_TOPICS_PART2 } from './topics-ceh-part2';
import { RoleId, SecurityTopic } from './types';

export const ALL_TOPICS: SecurityTopic[] = [
  ...DEFENSE_TOPICS,
  ...EXTRA_DEFENSE_TOPICS,
  ...OFFENSE_CLOUD_TOPICS,
  ...EXTRA_OFFENSE_TOPICS,
  ...CEH_TOPICS_PART1,
  ...CEH_TOPICS_PART2,
].sort((a, b) => a.roleId.localeCompare(b.roleId) || a.order - b.order);

const ROLE_STUDIO_FALLBACKS: Partial<Record<RoleId, RoleId[]>> = {
  'bug-bounty-hunter': ['penetration-tester', 'cloud-appsec'],
  'red-team-operator': ['penetration-tester'],
  'exploit-researcher': ['penetration-tester', 'cloud-appsec'],
  'threat-hunter': ['soc-analyst'],
  'incident-responder': ['soc-analyst'],
  'malware-analyst': ['soc-analyst'],
  'detection-engineer': ['soc-analyst', 'network-engineer'],
  'threat-intel-analyst': ['soc-analyst', 'grc-lead'],
  'iam-engineer': ['cloud-appsec', 'network-engineer'],
  'devsecops-engineer': ['cloud-appsec'],
  'security-architect': ['network-engineer', 'cloud-appsec', 'grc-lead'],
  'iot-ot-security': ['network-engineer'],
  'ai-security-engineer': ['cloud-appsec', 'grc-lead'],
};

export function getTopicsByRole(roleId: RoleId, customTopics: SecurityTopic[] = []): SecurityTopic[] {
  const direct = ALL_TOPICS.filter((t) => t.roleId === roleId);
  const custom = customTopics.filter((t) => t.roleId === roleId);
  if (direct.length > 0) {
    return [...direct, ...custom];
  }
  const fallbacks = ROLE_STUDIO_FALLBACKS[roleId] || ['soc-analyst'];
  const mapped = ALL_TOPICS.filter((t) => fallbacks.includes(t.roleId)).slice(0, 9);
  return [...mapped, ...custom];
}

export function getTopicById(id: string, customTopics: SecurityTopic[] = []): SecurityTopic | undefined {
  return [...ALL_TOPICS, ...customTopics].find((t) => t.id === id);
}
