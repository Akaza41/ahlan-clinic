"use client";

import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/doctors", label: "Doctors" },
  { href: "/treatments", label: "Treatments" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* logo */}
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-sky-500 to-violet-500 flex items-center justify-center text-xs font-bold">
            AC
          </div>
          <div>
            <p className="text-sm font-semibold tracking-wide">
              Ahlan Clinic
            </p>
            <p className="text-[11px] text-slate-400">
              Caring beyond treatment
            </p>
          </div>
        </div>

        {/* nav links */}
        <nav className="hidden sm:flex items-center gap-5 text-sm">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <a
                key={link.href}
                href={link.href}
                className="group relative px-1 py-1 text-slate-200 hover:text-sky-300 transition"
              >
                <span className={isActive ? "text-sky-300" : ""}>
                  {link.label}
                </span>
                <span
                  className={`pointer-events-none absolute left-1/2 -translate-x-1/2 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-sky-400 to-violet-400 transition-all duration-300 ${
                    isActive
                      ? "w-full opacity-100"
                      : "w-0 opacity-0 group-hover:w-full group-hover:opacity-100"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* right side actions */}
        <div className="flex items-center gap-2">
          {/* login / account */}
          <a
            href="/login"
            className="hidden sm:inline-flex text-xs sm:text-sm px-3 py-2 rounded-full border border-slate-700 text-slate-200 hover:border-sky-500 hover:text-sky-300 transition"
          >
            Log in
          </a>
          <a
            href="/signup"
            className="hidden sm:inline-flex text-xs sm:text-sm px-3 py-2 rounded-full border border-slate-700 text-slate-200 hover:border-sky-500 hover:text-sky-300 transition"
          >
            Create account
          </a>

          {/* main CTA */}
          <a
            href="/book-appointment"
            className="text-xs sm:text-sm px-3 sm:px-4 py-2 rounded-full bg-gradient-to-r from-sky-500 to-violet-500 font-semibold text-slate-950 shadow-lg shadow-sky-500/20 hover:shadow-violet-500/30 transition"
          >
            Book Appointment
          </a>
        </div>
      </div>
    </header>
  );
}
