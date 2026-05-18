'use client';

import { ReactNode } from 'react';

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <title>Tariflow - Trade Classification AI</title>
        <meta name="description" content="AI-powered HS Code classification" />
      </head>
      <body>
        <nav className="bg-white shadow-lg sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-blue-600">🌍 Tariflow</h1>
            <div className="flex gap-4">
              <a href="/" className="text-gray-700 hover:text-blue-600 transition">Home</a>
              <a href="/classify" className="text-gray-700 hover:text-blue-600 transition">Classify</a>
              <a href="/history" className="text-gray-700 hover:text-blue-600 transition">History</a>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
