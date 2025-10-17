import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/lib/LanguageContext';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Pandi AI – Your Spiritual AI Companion',
  description:
    'Experience Pandi AI, a multilingual spiritual companion powered by RAG technology, guiding you through Hindu mantras, rituals, and personalized journeys.',
  openGraph: {
    title: 'Pandi AI – Your Spiritual AI Companion',
    description:
      'Discover a RAG-powered knowledge base of mantras, rituals, and spiritual wisdom tailored in English, Hindi, and Kannada.',
    url: 'https://pandi.ai',
    siteName: 'Pandi AI',
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-black text-white antialiased`}>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
