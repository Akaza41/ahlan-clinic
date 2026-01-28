"use client";

import { FormEvent, useState } from "react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert("Login form submitted (demo only).");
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
            Patient portal login
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Sign in to manage your appointments and basic details.
          </p>
        </div>

        {/* Card */}
        <div className="relative rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl shadow-black/40">
          <div className="absolute -inset-x-10 -top-10 h-24 bg-gradient-to-r from-sky-500/10 via-violet-500/10 to-emerald-500/0 blur-3xl pointer-events-none" />

          <form onSubmit={handleSubmit} className="space-y-4 relative">
            {/* Email or phone */}
            <div>
              <label className="block text-xs text-slate-300 mb-1">
                Email or phone
              </label>
              <input
                type="text"
                required
                className="w-full rounded-xl bg-slate-950/80 border border-slate-800 px-3 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
                placeholder="you@example.com or +971-00-000-0000"
              />
            </div>

            {/* Password with show/hide */}
            <div>
              <label className="block text-xs text-slate-300 mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  className="w-full rounded-xl bg-slate-950/80 border border-slate-800 px-3 py-2.5 pr-10 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  placeholder="Enter your password"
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

            {/* Remember + forgot */}
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="h-3 w-3 rounded border-slate-700 bg-slate-950"
                />
                <span>Keep me signed in</span>
              </label>
              <button
                type="button"
                className="text-sky-300 hover:text-sky-200 font-medium"
              >
                Forgot password?
              </button>
            </div>

            {/* Button with hover + pointer */}
            <button
              type="submit"
              className="w-full mt-2 inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-gradient-to-r from-sky-500 to-violet-500 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/40 hover:shadow-violet-500/40 transition-transform transform hover:-translate-y-[1px] hover:brightness-110 cursor-pointer"
            >
              Login
            </button>
          </form>

          <p className="mt-4 text-[11px] text-slate-400 text-center">
            Don&apos;t have an account yet?{" "}
            <a
              href="/signup"
              className="text-sky-300 hover:text-sky-200 font-medium"
            >
              Create one in a minute
            </a>
          </p>

          <p className="mt-3 text-[10px] text-slate-500 text-center">
            This demo login does not store real medical records. For actual
            patient portals, connect this page to your clinic software.
          </p>
        </div>
      </div>
    </main>
  );
}
