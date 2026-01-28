export default function BottomStrip() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-4 py-10">
        {/* top: 4-column footer like GitHub */}
        <div className="grid gap-8 md:grid-cols-4 mb-8">
          {/* Column 1 – Brand / short about */}
          <div>
            <p className="text-base font-semibold text-slate-100 mb-2">
              Ahlan Clinic
            </p>
            <p className="text-xs text-slate-400 mb-4">
              Family-focused clinic providing general medicine, dentistry,
              dermatology and pediatrics under one roof.
            </p>
            <p className="text-xs text-slate-500">
              © {new Date().getFullYear()} Ahlan Clinic. All rights reserved.
            </p>
          </div>

          {/* Column 2 – Clinic */}
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-slate-400 uppercase mb-3">
              Clinic
            </p>
            <ul className="space-y-1.5 text-xs text-slate-300">
              <li>
                <a href="/" className="hover:text-sky-300">
                  Home
                </a>
              </li>
              <li>
                <a href="/doctors" className="hover:text-sky-300">
                  Our doctors
                </a>
              </li>
              <li>
                <a href="/treatments" className="hover:text-sky-300">
                  Treatments & pricing
                </a>
              </li>
              <li>
                <a href="/gallery" className="hover:text-sky-300">
                  Clinic gallery
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-sky-300">
                  Contact & location
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 – Patient */}
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-slate-400 uppercase mb-3">
              Patient
            </p>
            <ul className="space-y-1.5 text-xs text-slate-300">
              <li>
                <a href="/book-appointment" className="hover:text-sky-300">
                  Book appointment
                </a>
              </li>
              <li>
                <a href="/login" className="hover:text-sky-300">
                  Patient login
                </a>
              </li>
              <li>
                <a href="/signup" className="hover:text-sky-300">
                  Create account
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-sky-300">
                  Insurance & billing (demo)
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-sky-300">
                  FAQs (coming soon)
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 – Connect */}
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-slate-400 uppercase mb-3">
              Connect
            </p>

            <div className="space-y-2 mb-3">
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs text-slate-200 hover:border-sky-500 hover:text-sky-300 transition"
              >
                <img
                  src="/facebook.png"
                  alt="Facebook"
                  className="h-4 w-4 rounded-full"
                />
                <span>Facebook</span>
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs text-slate-200 hover:border-sky-500 hover:text-sky-300 transition"
              >
                <img
                  src="/instagram.png"
                  alt="Instagram"
                  className="h-5 w-5 rounded-full"
                />
                <span>Instagram</span>
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs text-slate-200 hover:border-sky-500 hover:text-sky-300 transition"
              >
                <img
                  src="/google-maps.png"
                  alt="Google Maps"
                  className="h-4 w-4 rounded-full"
                />
                <span>Google Maps</span>
              </a>
            </div>

            <p className="text-[11px] text-slate-400">
              Share your experience and help other families choose the right
              care for them.
            </p>
          </div>
        </div>

        {/* bottom strip like GitHub: small links row */}
        <div className="border-t border-slate-800 pt-4 mt-2 flex flex-wrap items-center justify-between gap-3">
          <p className="text-[11px] text-slate-500">
            This is a demo clinic website. Replace text, images and links with
            your real clinic details.
          </p>
          <div className="flex flex-wrap gap-3 text-[11px] text-slate-400">
            <a href="#" className="hover:text-sky-300">
              Privacy
            </a>
            <a href="#" className="hover:text-sky-300">
              Terms
            </a>
            <a href="#" className="hover:text-sky-300">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
