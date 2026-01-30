import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navigation from './components/Navigation';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Home & Garden Care Exchange | Dogsitting & Garden Services for Accommodation',
  description: 'Quality dogsitting and garden maintenance services in exchange for accommodation. A mutually beneficial arrangement for homeowners and house sitters.',
  keywords: ['House Sitting Exchange', 'Dog Sitting', 'Garden Care', 'Accommodation Exchange', 'Pet Care Exchange', 'Home Sitting', 'House Sitting'],
  authors: [{ name: 'Home & Garden Care Exchange' }],
  openGraph: {
    title: 'Home & Garden Care Exchange | Dogsitting for Accommodation',
    description: 'Quality dogsitting and garden maintenance in exchange for accommodation. No monetary exchange - a mutually beneficial arrangement.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} antialiased`}>
        <div className="min-h-screen bg-dark-bg grid-background">
          <Navigation />
          <main>{children}</main>
        </div>
      </body>
    </html>
  );
}
