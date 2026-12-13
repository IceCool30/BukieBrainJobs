import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';

/* Self-hosted via next/font/local from apps/web/fonts. These are the two
   brand families the Outlier system keeps: Cabinet Grotesk for display,
   Inter for body. See docs/team/audit/performance.md BBJ-AUD-100. */
const cabinetGrotesk = localFont({
  src: [
    { path: '../fonts/cabinet-4CO2ETY7NITKLUDKMYJ75RHJSPHOJ7XT.woff2', weight: '500' },
    { path: '../fonts/cabinet-WN5274VQ3AUBDFP74GB4EC4XYJ3EKVNE.woff2', weight: '700' },
    { path: '../fonts/cabinet-6QH2ALVTTK7IRVO5MYOQQ3OZNXW5SSS3.woff2', weight: '800' },
  ],
  display: 'swap',
  variable: '--font-display',
  preload: true,
});

const inter = localFont({
  src: [
    { path: '../fonts/inter-w1.ttf', weight: '300' },
    { path: '../fonts/inter-w2.ttf', weight: '400' },
    { path: '../fonts/inter-w3.ttf', weight: '500' },
    { path: '../fonts/inter-w4.ttf', weight: '600' },
    { path: '../fonts/inter-w5.ttf', weight: '700' },
    { path: '../fonts/inter-w6.ttf', weight: '800' },
  ],
  display: 'swap',
  variable: '--font-body',
  preload: true,
});

// BBJ-AUD-008: first paint uses the dark strip token. The inline theme script
// below switches this meta to navy when a visitor saved light mode. Both values
// mirror THEME_BAR_COLOR in lib/theme.ts and the browser-bar rule in THEME-001.
export const viewport: Viewport = {
  themeColor: '#07090D',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://bukie-brain-jobs.vercel.app'),
  title: 'BukieBrainJobs | Find trusted local BrainWorkers',
  description:
    "Explore local service categories, prepare booking details, and find flexible work with BukieBrainJobs.",
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }, { url: '/favicon.ico' }, { url: '/icons/icon-192x192.png', sizes: '192x192', type: 'image/png' }],
    apple: [{ url: '/icons/apple-touch-icon-180x180.png', sizes: '180x180' }],
    shortcut: [{ url: '/icons/icon-512x512.png' }],
  },
  manifest: '/manifest.json',
  openGraph: {
    title: 'BukieBrainJobs | Find trusted local BrainWorkers',
    description: "Explore local service categories and flexible work with BukieBrainJobs.",
    images: ['/images/og-banner-1200x630.png'],
    type: 'website',
    locale: 'en_NG',
    siteName: 'BukieBrainJobs',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BukieBrainJobs | Find trusted local BrainWorkers',
    description: "Explore local service categories and flexible work with BukieBrainJobs.",
    images: ['/images/og-banner-1200x630.png'],
  },
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://bukie-brain-jobs.vercel.app/#organization',
      name: 'BukieBrainJobs',
      url: 'https://bukie-brain-jobs.vercel.app',
      logo: 'https://bukie-brain-jobs.vercel.app/images/logo-icon.png',
      description: "Explore local service categories and flexible work with BukieBrainJobs.",
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+234-800-BUKIE-JOBS',
        contactType: 'customer support',
        areaServed: 'NG',
        availableLanguage: 'en',
      },
    },
    {
      '@type': 'WebSite',
      '@id': 'https://bukie-brain-jobs.vercel.app/#website',
      url: 'https://bukie-brain-jobs.vercel.app',
      name: 'BukieBrainJobs',
      publisher: {
        '@id': 'https://bukie-brain-jobs.vercel.app/#organization',
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${cabinetGrotesk.variable} ${inter.variable}`}>
      <head>
        {/* BBJ-AUD-008: saved preference only, no device preference, per THEME-001. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('bbj_theme_mode')==='light'?'light':'dark';var d=document.documentElement;d.setAttribute('data-theme',t);d.classList.toggle('dark',t==='dark');var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',t==='light'?'#001A41':'#07090D');}catch(e){var d=document.documentElement;d.setAttribute('data-theme','dark');d.classList.add('dark');}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
      </head>
      <body className="min-h-screen bg-[var(--bg)] font-sans text-[var(--text-main)] antialiased transition-colors duration-200">
        {children}
      </body>
    </html>
  );
}
