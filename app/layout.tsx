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
  title: 'Aditya Kothari | Software Engineering & Applied ML',
  description:
    'Aditya Kothari | Software Engineering & Applied ML — Computer Science undergraduate at JECRC University building Python backend applications, PostgreSQL databases, Dockerized deployments, and applied ML/AI systems.',
  keywords: [
    'Aditya Kothari',
    'Software Engineering',
    'Applied ML',
    'PostgreSQL',
    'Python',
    'Docker',
    'Machine Learning',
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
