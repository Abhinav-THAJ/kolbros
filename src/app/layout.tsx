import type { Metadata } from 'next';
import { Playfair_Display, Montserrat } from 'next/font/google';
import './globals.css';
import ReactQueryProvider from '@/components/ReactQueryProvider';
import ScrollProvider from '@/components/ScrollProvider';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const playfair = Playfair_Display({
  variable: '--font-serif',
  subsets: ['latin'],
});

const montserrat = Montserrat({
  variable: '--font-sans',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'KOLBROS — Premium Kerala Spices | Headless WooCommerce Store',
  description:
    'Experience world-class luxury organic Indian spices and Kerala-origin culinary items sourced sustainably. Headless WooCommerce + Next.js App Router.',
  openGraph: {
    title: 'KOLBROS — Premium Kerala Spices',
    description: 'High-end culinary ingredients and authentic Indian spices.',
    images: [{ url: '/generated/hero_spices.png' }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${montserrat.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#faf7f2] font-sans text-zinc-900 selection:bg-amber-500 selection:text-white">
        <ReactQueryProvider>
          <ScrollProvider>
            {/* Custom Premium Spice Dust Background overlay */}
            <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.03] bg-[radial-gradient(#d97706_1px,transparent_1px)] [background-size:24px_24px]" />
            
            <Navbar />
            <main className="flex-1 flex flex-col relative z-10">{children}</main>
            <Footer />
          </ScrollProvider>
        </ReactQueryProvider>
      </body>
    </html>
  );
}
