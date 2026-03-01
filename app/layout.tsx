import type { Metadata } from 'next';
import './globals.css';
import { Inter } from 'next/font/google';
import { Toaster } from '@/components/ui/sonner';
import { SessionProvider } from 'next-auth/react';
import { auth } from '@/lib/auth';
import NextTopLoader from 'nextjs-toploader';
import { TRPCProvider } from '@/trpc/client';
import config from '@/lib/config';

const inter = Inter({ subsets: ['latin'], weight: ['400', '700'] });

export const metadata: Metadata = {
  metadataBase: new URL(config.env.nextPublicUrl),
  title: {
    default: 'Candra Wali Sanjaya | Portfolio',
    template: '%s - Candra Wali Sanjaya | Portfolio',
  },
  description: 'Portfolio website of Candra Wali Sanjaya showcasing projects and expertise in web development, React, and Next.js.',
  keywords: ['Portfolio', 'Next.js', 'React', 'JavaScript', 'Web Development', 'SEO', 'Candra Wali Sanjaya'],
  authors: [{ name: 'Candra Wali Sanjaya' }],
  creator: 'Candra Wali Sanjaya',
  publisher: 'Candra Wali Sanjaya',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: config.env.nextPublicUrl,
    title: 'Candra Wali Sanjaya | Portfolio',
    description: 'Explore the portfolio of Candra Wali Sanjaya, featuring projects in web development, React, and Next.js with modern best practices and SEO optimization.',
    siteName: 'Candra Wali Sanjaya | Portfolio',
    images: [
      {
        url: `${config.env.nextPublicUrl}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: 'Candra Wali Sanjaya Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Candra Wali Sanjaya | Portfolio',
    description: 'Discover projects and skills of Candra Wali Sanjaya in web development using React and Next.js.',
    creator: '@chndrwali',
    images: [`${config.env.nextPublicUrl}/twitter-image.jpg`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();
  console.table({ session });

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>
        <NextTopLoader showSpinner={false} />
        <SessionProvider session={session}>
          <TRPCProvider>{children}</TRPCProvider>
          <Toaster />
        </SessionProvider>
      </body>
    </html>
  );
}
