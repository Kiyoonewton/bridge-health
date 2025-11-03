import type { Metadata } from 'next';
import './globals.css';
import Navigation from '@/components/Navigation';

export const metadata: Metadata = {
  title: 'LifeNet Health - Advancing Medicine Through Innovation',
  description: 'Tissue Science & Research, Clinical Education, and Analytics',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navigation />
        <main className="min-h-screen bg-gray-50">
          {children}
        </main>
        <footer className="bg-gray-800 text-white py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p>© 2025 DAMUA • LifeNet Health. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
