import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Auth0ProviderWrapper from '@/lib/auth0-provider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Auth0 Integration',
  description: 'Next.js app with Auth0 email and SMS authentication',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Auth0ProviderWrapper>{children}</Auth0ProviderWrapper>
      </body>
    </html>
  );
}
