"use client";

import { FormEvent } from "react";

export default function BookAppointmentPage() {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Appointment form submitted");
    alert("Thank you! We will contact you shortly.");
  };

  return (
    <main className="bg-slate-950">
      <section className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-3xl sm:text-4xl font-bold mb-4">
          Book an{" "}
          <span className="bg-gradient-to-r from-sky-400 to-violet-400 bg-clip-text text-transparent">
            Appointment
          </span>
        </h1>
        <p className="text-sm sm:text-base text-slate-300 mb-8 max-w-2xl">
          Share your basic details and preferred time. Our team will reach out
          to confirm your appointment and guide you with the next steps.
        </p>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-4"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-slate-300 mb-1">
                Full Name
              </label>
              <input
                type="text"
                required
                className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
                placeholder="Enter your full name"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-300 mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                required
                className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
                placeholder="+971-00-000-0000"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-slate-300 mb-1">
              Preferred Department
            </label>
            <select
              className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
              defaultValue=""
            >
              <option value="" disabled>
                Select department
              </option>
              <option>General Medicine</option>
              <option>Dentistry</option>
              <option>Dermatology</option>
              <option>Pediatrics</option>
            </select>
          </div>

          <div>
            <label className="block text-xs text-slate-300 mb-1">
              Preferred Date & Time
            </label>
            <input
              type="text"
              className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
              placeholder="e.g. Tomorrow after 6 PM"
            />
          </div>

          <div>
            <label className="block text-xs text-slate-300 mb-1">
              Additional Notes
            </label>
            <textarea
              rows={3}
              className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
              placeholder="Share any symptoms or special requests"
            />
          </div>

          <button
            type="submit"
            className="mt-2 inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-gradient-to-r from-sky-500 to-violet-500 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/30 hover:shadow-violet-500/30 transition"
          >
            Submit request
          </button>
        </form>
      </section>
    </main>
  );
}
