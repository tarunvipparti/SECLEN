import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, DM_Sans, IBM_Plex_Mono } from 'next/font/google';
import { PWAClient } from '@/components/PWAClient';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#0F172A',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  title: 'SecLens — Role-Based Cybersecurity & Ethical Hacking',
  description:
    'Master cybersecurity and ethical hacking by role. Switch between plain-English, technical, red team, blue team, and executive perspectives with interactive narrated video briefings.',
  applicationName: 'SecLens',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'SecLens',
  },
  formatDetection: {
    telephone: false,
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/pwa-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    title: 'SecLens — Role-Based Cybersecurity & Ethical Hacking',
    description:
      'Master cybersecurity and ethical hacking by role. Switch between plain-English, technical, red team, blue team, and executive perspectives with interactive narrated video briefings.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SecLens — Role-Based Cybersecurity & Ethical Hacking',
    description:
      'Role-based cybersecurity and ethical hacking explanations across five perspectives with interactive narrated video briefings.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${dmSans.variable} ${ibmPlexMono.variable} scroll-smooth`}
    >
      <body
        className="font-sans bg-[#F8FAFC] text-[#0F172A] antialiased selection:bg-[#1D4ED8]/15 selection:text-[#1D4ED8]"
        suppressHydrationWarning
      >
        {children}
        <PWAClient />
      </body>
    </html>
  );
}
