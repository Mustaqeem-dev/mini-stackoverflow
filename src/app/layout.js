"use client";

import './globals.css';
import Link from 'next/link';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState, useEffect } from 'react';
import useAuthStore from "../lib/store";
import { useRouter } from "next/navigation";

export default function RootLayout({ children }) {
  const [queryClient] = useState(() => new QueryClient());
  const { token, clearAuth, restore } = useAuthStore();
  const router = useRouter();

  // Restore token from localStorage on mount
  useEffect(() => {
    restore();
  }, [restore]);

  console.log("Auth token in layout:", token);

  const handleLogout = () => {
    clearAuth();
    router.push("/login");
  };

  return (
    <html lang="en">
      <body>
        <QueryClientProvider client={queryClient}>
          <nav className="p-4 bg-gray-800 text-white flex items-center justify-between">
            <div>
              <Link href="/" className="mr-4">Home</Link>
              <Link href="/questions" className="mr-4">Questions</Link>
            </div>
            <div>
              {!token ? (
                <Link href="/login" className="ml-4">Login</Link>
              ) : (
                <button
                  onClick={handleLogout}
                  className="ml-4 bg-yellow-400 text-blue-900 px-4 py-1 rounded font-bold hover:bg-yellow-500 transition"
                >
                  Logout
                </button>
              )}
            </div>
          </nav>
          <main className="min-h-[80vh] flex justify-center items-start bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950 p-6">
            <div className="w-full max-w-3xl bg-blue-950 border-2 rounded-xl shadow-xl p-8 text-yellow-100">
              {children}
            </div>
          </main>
        </QueryClientProvider>
      </body>
    </html>
  );
}
