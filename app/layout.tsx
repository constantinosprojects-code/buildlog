import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://buildlog-three.vercel.app'),
  title: {
    default: 'BuildLog — Engineering Project Tracker & Proof-of-Work Timeline',
    template: '%s | BuildLog',
  },
  description:
    'BuildLog is a free engineering project tracker and proof-of-work timeline for makers, coders, and hardware builders. Log ideas, prototypes, failures, and breakthroughs in one shareable timeline.',
  keywords: [
    'engineering project tracker',
    'maker build log',
    'hardware build log',
    'coding portfolio timeline',
    'proof of work portfolio',
    'robotics project log',
    'build in public tracker',
  ],
  openGraph: {
    title: 'BuildLog — Proof-of-Work Timeline for Builders',
    description:
      'Turn messy notes, error logs, and build photos into a clean, verifiable engineering timeline.',
    url: 'https://buildlog-three.vercel.app',
    siteName: 'BuildLog',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BuildLog — Proof-of-Work Timeline for Builders',
    description:
      'Document every Idea, Prototype, Failure, and Breakthrough in one clean engineering timeline.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}