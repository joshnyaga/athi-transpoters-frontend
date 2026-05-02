import type { Metadata } from 'next';
import { Manrope, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { Header, Footer } from '@/components/layout';
import { SITE_CONFIG } from '@/lib/constants';

const manrope = Manrope({
  variable: '--font-manrope',
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600', '700', '800'],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: '--font-plus-jakarta',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
});

export const metadata: Metadata = {
  title: {
    default: SITE_CONFIG.name,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: ['logistics', 'freight', 'shipping', 'cargo', 'transportation'],
  authors: [{ name: SITE_CONFIG.name }],
  creator: SITE_CONFIG.name,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_CONFIG.url,
    title: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    siteName: SITE_CONFIG.name,
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${plusJakarta.variable} h-full antialiased`}>
      <head>
        <meta name="apple-mobile-web-app-title" content="AthiTransporters" />
      </head>
      <body style={{ fontFamily: 'var(--font-manrope)' }}>
        <div className="mx-auto flex min-h-screen flex-col md:items-center">
          <Header />
          <main className="w-full px-4 sm:px-8 md:px-8 lg:px-56">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
