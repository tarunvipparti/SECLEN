import type { Metadata } from 'next';
import { TopicDirectoryClient } from '@/components/TopicDirectoryClient';
import { CATALOG_TOPICS } from '@/lib/encyclopedia';

export const metadata: Metadata = {
  title: `All ${CATALOG_TOPICS.length} Cybersecurity Topics (A–Z) | SecLens`,
  description:
    'Search and browse every individual cybersecurity and ethical hacking topic A–Z, by domain, track, and difficulty—each with a dedicated 30-section structured guide.',
};

export default function TopicsDirectoryPage() {
  return <TopicDirectoryClient />;
}
