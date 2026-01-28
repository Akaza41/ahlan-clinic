"use client";

import BottomStrip from "@/components/BottomStrip";

export default function ContactPage() {
  return (
    <main className="bg-slate-950">
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h1 className="text-3xl sm:text-4xl font-bold mb-4 text-slate-100">
          Contact{" "}
          <span className="bg-gradient-to-r from-sky-400 to-violet-400 bg-clip-text text-transparent">
            Ahlan Clinic
          </span>
        </h1>
        <p className="text-sm sm:text-base text-slate-300 mb-8 max-w-2xl">
          Reach out to us for general questions, feedback or help choosing the
          right doctor. For booking a visit, please use the “Book Appointment”
          page.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {/* contact details */}
          <div className="space-y-5">
            <div>
              <h2 className="text-sm font-semibold text-slate-100 mb-2">
                Clinic address
              </h2>
              <p className="text-sm text-slate-300">
                Ahlan Clinic, XYZ Street,
                <br />
                Area / City, Country
              </p>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-100 mb-2">
                Call or WhatsApp
              </h2>
              <p className="text-sm text-slate-300">
                Phone: +971-00-000-0000
                <br />
                WhatsApp: +971-00-000-0000
              </p>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-100 mb-2">
                Email
              </h2>
              <p className="text-sm text-slate-300">
                info@ahlanclinic.com
              </p>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-100 mb-2">
                Opening hours
              </h2>
              <p className="text-sm text-slate-300">
                Saturday – Thursday: 9:00 AM – 9:00 PM
                <br />
                Friday: 5:00 PM – 9:00 PM
              </p>
            </div>
          </div>

          {/* quick message form */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-4">
            <h2 className="text-sm font-semibold text-slate-100 mb-1">
              Send us a message
            </h2>
            <p className="text-xs text-slate-400 mb-3">
              Share your question and our team will get back to you.
            </p>

            <div>
              <label className="block text-xs text-slate-300 mb-1">
                Your Name
              </label>
              <input
                type="text"
                className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
                placeholder="Enter your name"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-300 mb-1">
                Phone or Email
              </label>
              <input
                type="text"
                className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
                placeholder="How should we contact you?"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-300 mb-1">
                Message
              </label>
              <textarea
                rows={3}
                className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
                placeholder="Write your question or feedback"
              />
            </div>

            <button
              type="button"
              className="mt-2 inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-gradient-to-r from-sky-500 to-violet-500 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/30 hover:shadow-violet-500/30 transition"
            >
              Send message
            </button>
          </div>
        </div>
      </section>

      <BottomStrip />
    </main>
  );
}
