import type { Metadata } from 'next';
import { Syne, Bricolage_Grotesque, Space_Grotesk } from 'next/font/google';
import './globals.css';

const fontDisplay = Syne({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-syne',
  display: 'swap',
});

const fontBody = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-bricolage',
  display: 'swap',
});

const fontMono = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Antarakata Coffee | Specialty Coffee & All-Day Meal',
  description: 'Antarakata Coffee - Specialty coffee house in Semarang and Solo. Est. 2016. The survival kit for your daily coffee and food culture.',
  keywords: 'Antarakata Coffee, Specialty Coffee Semarang, Cafe Semarang, All-Day Meal, Coffee Roasters',
  openGraph: {
    title: 'Antarakata Coffee',
    description: 'Specialty coffee house beyond the cup. All-day meals, desserts, cultural events.',
    url: 'https://antarakatacoffee.com',
    siteName: 'Antarakata Coffee',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Antarakata Coffee',
    description: 'Specialty coffee house beyond the cup. All-day meals, desserts, cultural events.',
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fontDisplay.variable} ${fontBody.variable} ${fontMono.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-cream-100 text-black-900 overflow-x-hidden selection:bg-yellow-400 selection:text-black-900">
        {children}
      </body>
    </html>
  );
}
