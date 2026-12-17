import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Geist_Mono, Noto_Sans_Tamil } from 'next/font/google';
import './globals.css';
import { AgriProvider } from '@/context/AgriContext';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

const plusJakarta = Plus_Jakarta_Sans({
  variable: '--font-sans',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
});

const notoTamil = Noto_Sans_Tamil({
  variable: '--font-tamil',
  subsets: ['tamil'],
  weight: ['400', '500', '600', '700'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'AGRI SAATHI — Grow Better. Naturally. Profitably.',
  description:
    'Agriculture assistance and marketplace platform for natural fertilizer alternatives, local farm resources, crop diagnosis, cultivation journeys, and bilingual farming support.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${notoTamil.variable} ${geistMono.variable} h-full`}
    >
      <body className="min-h-dvh flex flex-col bg-background text-foreground font-sans">
        <AgriProvider>
          <Suspense fallback={<header className="h-16 border-b border-border bg-white" />}>
            <Navbar />
          </Suspense>
          <main className="flex-1">{children}</main>
          <Footer />
        </AgriProvider>
      </body>
    </html>
  );
}
