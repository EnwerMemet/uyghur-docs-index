import type { Metadata } from 'next';
import { Inter, Merriweather } from 'next/font/google';
import Navbar from '@/components/Navbar';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const merriweather = Merriweather({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-serif',
});

export const metadata: Metadata = {
  title: 'Uyghur Docs Index | Curated Books, Reports & Primary Evidence',
  description:
    'A curated, link-first research directory connecting readers to English-language books, human rights reports, leaked official records, and documentaries on the Uyghur crisis.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${merriweather.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-stone-50 font-sans text-slate-900 antialiased">
        <Navbar />
        {children}
      </body>
    </html>
  );
}