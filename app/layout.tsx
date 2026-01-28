import "./globals.css";
import type { Metadata } from "next";
import { ScrollToTop } from "./ScrollToTop";
import { Navbar } from "./Navbar";

export const metadata: Metadata = {
  title: "Ahlan Clinic | Premium Medical Care",
  description:
    "Modern multi-specialty clinic website built with Next.js and Tailwind CSS.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased">
        <ScrollToTop />

        <div className="min-h-screen flex flex-col">
          {/* Navbar (client component) */}
          <Navbar />

          {/* Page content */}
          <main className="flex-1">{children}</main>

          {/* Footer (solid background, no gap above) */}
          <footer className="border-t border-slate-800 bg-slate-950">
            <div className="max-w-6xl mx-auto px-4 py-6 text-xs sm:text-sm text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-2">
              <p>
                © {new Date().getFullYear()} Ahlan Clinic. All rights reserved.
              </p>
              <p className="text-slate-500">
                Built for practice by Dattebayo with Next.js & Tailwind.
              </p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
