import './globals.css';
import { Bangers } from 'next/font/google';

const bangers = Bangers({ subsets: ['latin'], weight: '400' });

export const metadata = {
  title: 'Battle Aura',
  description: 'High-energy 90s battle anime aesthetic',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={bangers.className}>{children}</body>
    </html>
  );
}
