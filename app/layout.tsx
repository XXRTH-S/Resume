import type { Metadata } from 'next';
import './globals.css';
import './glass.css';
import { Prompt } from 'next/font/google';
const thaiFont = Prompt({ subsets: ['thai', 'latin'], weight: ['400', '500', '600', '700'], display: 'swap', variable: '--font-thai' });
import { LanguageProvider } from './Language';
import { siteUrl } from './site';
const title = 'Suteemon Yodying — Full-Stack Developer';
const description = 'Suteemon Yodying, a Bangkok-based Full-Stack Developer at Bangkok Expressway and Metro. Web and mobile development with React, TypeScript, Node.js, SQL Server, and Flutter.';
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: { type: 'website', url: '/', siteName: 'Suteemon Yodying', title, description, locale: 'en_US' },
  twitter: { card: 'summary_large_image', title, description },
};
const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Suteemon Yodying',
  alternateName: 'สุธีมนต์ ยศยิ่ง',
  jobTitle: 'Full-Stack Developer',
  url: siteUrl,
  sameAs: ['https://github.com/XXRTH-S'],
  worksFor: { '@type': 'Organization', name: 'Bangkok Expressway and Metro Public Company Limited' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Silpakorn University' },
  address: { '@type': 'PostalAddress', addressLocality: 'Bangkok', addressCountry: 'TH' },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-theme="light"><body className={thaiFont.variable}><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}/><LanguageProvider>{children}</LanguageProvider></body></html>;
}
