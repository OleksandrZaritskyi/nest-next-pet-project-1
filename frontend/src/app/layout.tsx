import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'Quiz Builder',
  description: 'Build and take quizzes',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900">
        <header className="bg-white shadow-sm">
          <div className="max-w-5xl mx-auto px-4 py-4 flex gap-6">
            <Link href="/" className="font-bold text-xl text-blue-600">
              Quiz Builder
            </Link>
            <nav className="flex gap-4 items-center">
              <Link href="/quizzes" className="hover:text-blue-600 transition-colors">
                Quizzes
              </Link>
              <Link href="/create" className="hover:text-blue-600 transition-colors">
                Create
              </Link>
            </nav>
          </div>
        </header>
        <main className="max-w-5xl mx-auto px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
