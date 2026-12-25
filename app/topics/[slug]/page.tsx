import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CATALOG_TOPICS, getCatalogTopicBySlug } from '@/lib/encyclopedia';
import { buildFullTopicPage } from '@/lib/topic-builder';
import { TopicDetailView } from '@/components/TopicDetailView';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return CATALOG_TOPICS.map((topic) => ({ slug: topic.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const topic = getCatalogTopicBySlug(slug);
  if (!topic) {
    return {
      title: 'Topic Not Found | SecLens',
    };
  }
  return {
    title: `${topic.title} — Full Explanation | SecLens`,
    description: topic.summary,
  };
}

export default async function TopicDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const topic = getCatalogTopicBySlug(slug);
  if (!topic) {
    notFound();
  }
  const pageData = buildFullTopicPage(topic);
  return <TopicDetailView data={pageData} />;
}
