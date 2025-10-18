import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import NavBar from '@/components/NavBar';

export const metadata: Metadata = {
  title: 'Worker Dashboard',
  description: 'Dark theme worker control panel'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-bs-theme="dark">
      <body>
        <NavBar />
        <main className="container-xxl pt-4 pb-5">
          {children}
        </main>
        <Script src="/bootstrap-init.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
