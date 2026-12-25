import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'SecLens — Cybersecurity & Ethical Hacking',
    short_name: 'SecLens',
    description:
      'Role-based cybersecurity and ethical hacking studio with 728 standalone full explanations, 18 roles, tools, commands, and narrated briefings for Android, iOS, and Windows.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'any',
    background_color: '#0F172A',
    theme_color: '#0F172A',
    categories: ['education', 'security', 'productivity'],
    icons: [
      {
        src: '/pwa-192x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/pwa-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/pwa-maskable-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
    shortcuts: [
      {
        name: 'All Topics (A–Z)',
        short_name: 'Topics A–Z',
        description: 'Browse all 728 standalone cybersecurity explanations',
        url: '/topics',
        icons: [{ src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' }],
      },
      {
        name: 'Bug Bounty Topics',
        short_name: 'Bug Bounty',
        description: 'Explore Bug Bounty Hunter guides and web research topics',
        url: '/topics?role=bug-bounty-hunter',
        icons: [{ src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' }],
      },
      {
        name: 'Security Tools',
        short_name: 'Tools',
        description: 'Open the command reference directory',
        url: '/#tools',
        icons: [{ src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' }],
      },
    ],
  };
}
