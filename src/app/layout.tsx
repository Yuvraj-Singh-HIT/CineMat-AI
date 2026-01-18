
import type { Metadata, Viewport } from 'next';
import { Toaster } from "@/components/ui/toaster"
import './globals.css';

export const viewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'CineMat AI',
  description: 'AI-powered script generation and refinement tool for filmmakers and writers.',
  icons: {
    icon: '/favicon.svg',
    apple: '/favicon.svg',
  },
  manifest: '/site.webmanifest',
  keywords: ['AI script writer', 'movie script generator', 'screenplay tool', 'AI storytelling', 'film script assistant'],
  authors: [{ name: 'CineMat AI Team' }],
  openGraph: {
    title: 'CineMat AI - AI-Powered Script Generation',
    description: 'Generate and refine movie scripts with AI assistance',
    url: 'https://cinemat-ai.vercel.app',
    siteName: 'CineMat AI',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CineMat AI - AI-Powered Script Generation',
    description: 'Generate and refine movie scripts with AI assistance',
    creator: '@cinemat_ai',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
