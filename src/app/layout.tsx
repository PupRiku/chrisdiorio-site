import type { Metadata } from 'next';
import { Syne, DM_Sans } from 'next/font/google';
import { ThemeProvider } from 'next-themes';
//import Navbar from '@/components/Navbar';
//import Footer from '@/components/Footer';
import './globals.css';

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  weight: ['400', '600', '700', '800'],
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  weight: ['300', '400', '500', '600'],
});

export const metadata: Metadata = {
  title: 'Chris Diorio — Product Thinker. Human-Centered Builder.',
  description:
    'Portfolio of Chris Diorio — PM, UX-trained technologist, and builder of software people actually want to use.',
  openGraph: {
    title: 'Chris Diorio',
    description: 'Product Thinker. Human-Centered Builder.',
    url: 'https://chrisdiorio.net',
    siteName: 'Chris Diorio',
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
    <html lang="en" suppressHydrationWarning>
      <body className={`${syne.variable} ${dmSans.variable}`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
        >
          {/* <Navbar /> */}
          <main>{children}</main>
          {/* <Footer /> */}
        </ThemeProvider>
      </body>
    </html>
  );
}
