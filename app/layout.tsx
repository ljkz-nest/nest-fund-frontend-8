import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { site } from '@/lib/seo';
import { I18nProvider } from '@/lib/i18n';

const inter = Inter({ subsets: ['latin'], display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} – Invest in Global Mortgages`,
    template: `%s | ${site.name}`
  },
  description: site.description,
  openGraph: { type: 'website', locale: site.locale, url: site.url, title: `${site.name} – Invest in Global Mortgages`, description: site.description, siteName: site.name },
  twitter: { card: 'summary_large_image', title: `${site.name} – Invest in Global Mortgages`, description: site.description }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <a href="#main" className="skip-link">Skip to content</a>
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}