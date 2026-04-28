import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "FRK Enterprise ERP",
  description: "Central Enterprise Resource Planning System for FRK Manufacturing",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 text-gray-900`}>
        <div className="flex h-screen overflow-hidden">
          {/* Sidebar */}
          <Sidebar />

          {/* Main Content Area */}
          <div className="relative flex flex-col flex-1 overflow-y-auto overflow-x-hidden">
            {/* Header placeholder (optional) */}
            <header className="sticky top-0 z-30 flex w-full items-center justify-between bg-white px-6 py-4 shadow-sm border-b border-gray-200">
              <h1 className="text-xl font-semibold text-gray-800">Factory Dashboard</h1>
              <div className="flex items-center gap-4">
                <div className="h-8 w-8 rounded-full bg-gray-300"></div>
                <span className="text-sm font-medium">Admin User</span>
              </div>
            </header>

            {/* Page Content */}
            <main className="p-8 flex-1">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
