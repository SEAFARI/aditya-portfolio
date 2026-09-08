import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const viewport: Viewport = {
  themeColor: '#000000',
};

export const metadata: Metadata = {
  title: 'Aditya Kothari — Computational Biology & Machine Learning',
  description:
    'Computer Science undergraduate at JECRC University, researching interpretable machine learning and deep learning models for biomedical prediction.',
  keywords: [
    'Aditya Kothari',
    'Computational Biology',
    'Machine Learning',
    'Explainable AI',
    'Bioinformatics',
    'JECRC University',
  ],
  authors: [{ name: 'Aditya Kothari' }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} dark`}>
      <body className="bg-black text-white font-sans selection:bg-white/20 selection:text-white">
        {children}
      </body>
    </html>
  );
}
