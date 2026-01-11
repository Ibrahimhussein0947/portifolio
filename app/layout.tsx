import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
//import Header from '@/components/Header';
//import Footer from '@/components/Footer';
import Header from './components/Header';
import Footer from './components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Ibrahim Hussein - Portfolio',
  description: 'Full Stack Developer & UI/UX Designer',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en' className='scroll-smooth'>
      <body
        className={`${inter.className} bg-white text-gray-900 dark:bg-gray-900 dark:text-white`}
      >
        <div className='flex min-h-screen flex-col'>
          <Header />
          <main className='flex-1'>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
