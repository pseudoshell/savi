import type { Metadata } from 'next';
import { Inter, IBM_Plex_Mono, Lobster } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const ibmMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-ibm-mono',
  display: 'swap',
});

const lobster = Lobster({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-lobster',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'SAVI — Savidhare Minerals, Vijayapura',
  description:
    'Pure mineral-balanced packaged drinking water crafted in Vijayapura by Savidhare Minerals. Direct daily 20L cans, retail bottles, and event water supply.',
  openGraph: {
    title: 'SAVI — Savidhare Minerals, Vijayapura',
    description:
      'Pure mineral-balanced packaged drinking water crafted in Vijayapura by Savidhare Minerals.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SAVI — Savidhare Minerals, Vijayapura',
    description:
      'Pure mineral-balanced packaged drinking water crafted in Vijayapura by Savidhare Minerals.',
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
      className={`${inter.variable} ${ibmMono.variable} ${lobster.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-white text-[#0A0A0A] font-sans"
      >
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if ('scrollRestoration' in history) history.scrollRestoration='manual';window.scrollTo(0,0);",
          }}
        />
        {children}
      </body>
    </html>
  );
}
