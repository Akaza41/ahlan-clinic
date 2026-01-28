"use client";

import { FormEvent, useState } from "react";

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert("Signup form submitted (demo only).");
  };

  return (
    <main className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        {/* Logo / title */}
        <div className="mb-6 text-center">
          <p className="text-[11px] font-semibold tracking-[0.25em] text-sky-400 uppercase mb-2">
            Ahlan Medical Center
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-100 mb-1">
            Create your patient account
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Save your details once, book faster next time.
          </p>
        </div>

        {/* Card */}
        <div className="relative rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl shadow-black/40">
          <div className="absolute -inset-x-10 -top-10 h-24 bg-gradient-to-r from-emerald-500/10 via-sky-500/10 to-violet-500/0 blur-3xl pointer-events-none" />

          <form onSubmit={handleSubmit} className="space-y-4 relative">
            {/* Name */}
            <div>
              <label className="block text-xs text-slate-300 mb-1">
                Full name
              </label>
              <input
                type="text"
                required
                className="w-full rounded-xl bg-slate-950/80 border border-slate-800 px-3 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
                placeholder="Enter your full name"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs text-slate-300 mb-1">
                Email
              </label>
              <input
                type="email"
                required
                className="w-full rounded-xl bg-slate-950/80 border border-slate-800 px-3 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
                placeholder="you@example.com"
              />
            </div>

            {/* Phone – numbers only via pattern */}
            <div>
              <label className="block text-xs text-slate-300 mb-1">
                Phone number
              </label>
              <input
                type="tel"
                required
                inputMode="numeric"
                pattern="[0-9]{7,15}"
                title="Please enter only digits (7 to 15 numbers)."
                className="w-full rounded-xl bg-slate-950/80 border border-slate-800 px-3 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
                placeholder="e.g. 0501234567"
              />
            </div>

            {/* Password with show/hide */}
            <div>
              <label className="block text-xs text-slate-300 mb-1">
                Create password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  className="w-full rounded-xl bg-slate-950/80 border border-slate-800 px-3 py-2.5 pr-10 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  placeholder="At least 6 characters"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-[11px] text-slate-400 hover:text-sky-300 cursor-pointer"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Checkbox */}
            <div className="text-[11px] text-slate-400">
              <label className="inline-flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  className="mt-[2px] h-3 w-3 rounded border-slate-700 bg-slate-950"
                />
                <span>
                  I understand this is a demo account and no real medical
                  records are stored. For emergencies, I will contact the clinic
                  directly.
                </span>
              </label>
            </div>

            {/* Button with hover + pointer */}
            <button
              type="submit"
              className="w-full mt-2 inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-gradient-to-r from-emerald-500 to-sky-500 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/40 hover:shadow-sky-500/40 transition-transform transform hover:-translate-y-[1px] hover:brightness-110 cursor-pointer"
            >
              Create account
            </button>
          </form>

          <p className="mt-4 text-[11px] text-slate-400 text-center">
            Already have an account?{" "}
            <a
              href="/login"
              className="text-sky-300 hover:text-sky-200 font-medium"
            >
              Login instead
            </a>
          </p>
        </div>
      </div>
    </main>
  );
}
