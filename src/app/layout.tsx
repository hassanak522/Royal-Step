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
  title: 'Royal Step — Handcrafted Leather & Everyday Footwear',
  description:
    'Discover full-grain Oxford formals, double-sole Kaptaan chappals, loafers, and urban sneakers. Crafted in Karachi, delivered nationwide with open-parcel COD.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${jakarta.variable} ${playfair.variable} scroll-smooth`}>
      <body className="font-sans bg-[#FAFAFA] text-neutral-950 antialiased selection:bg-amber-200 selection:text-neutral-950 flex flex-col min-h-screen">
        <StorefrontNavbar />
        <main className="flex-1">{children}</main>
        <StorefrontFooter />
      </body>
    </html>
  );
}
