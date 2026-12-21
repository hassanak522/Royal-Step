import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Playfair_Display } from 'next/font/google';
import './globals.css';
import StorefrontNavbar from '@/components/Navbar';
import StorefrontFooter from '@/components/Footer';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-playfair',
});

export const metadata: Metadata = {
  title: 'Walkify — Men’s Casuals, Joggers & Everyday Footwear',
  description:
    'Shop curated men’s joggers, everyday sneakers, slip-ons, and casuals stocked in EU 40–45 with open-parcel COD and easy 7-day size swaps across Pakistan.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${jakarta.variable} ${playfair.variable} scroll-smooth`}>
      <body className="font-sans bg-[#FCFBF8] text-stone-900 antialiased selection:bg-amber-200 selection:text-stone-950 flex flex-col min-h-screen">
        <StorefrontNavbar />
        <main className="flex-1">{children}</main>
        <StorefrontFooter />
      </body>
    </html>
  );
}
