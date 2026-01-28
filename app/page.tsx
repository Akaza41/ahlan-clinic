"use client";

import Image from "next/image";
import BottomStrip from "@/components/BottomStrip";
import { useEffect, useRef, useState } from "react";

const GALLERY_IMAGES = [
  { src: "/clinic-1.jpg", alt: "Clinic reception and waiting area" },
  { src: "/clinic-2.jpg", alt: "Clinic treatment room" },
  { src: "/clinic-3.jpg", alt: "Clinic waiting area" },
  { src: "/clinic-4.jpg", alt: "Clinic corridor" },
  { src: "/clinic-5.jpg", alt: "Clinic exterior view" },
];

// simple hook: detect when element enters viewport
function useInView(options?: IntersectionObserverInit) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2, ...options }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [options]);

  return { ref, inView };
}

// generic count‑up component
function AnimatedNumber({
  from = 0,
  to,
  duration = 1500,
  decimals = 0,
  suffix = "",
}: {
  from?: number;
  to: number;
  duration?: number;
  decimals?: number;
  suffix?: string;
}) {
  const [value, setValue] = useState(from);
  const { ref, inView } = useInView();

  useEffect(() => {
    if (!inView) return;

    const start = performance.now();
    const diff = to - from;

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const next = from + diff * progress;
      setValue(next);
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [inView, from, to, duration]);

  return (
    <span ref={ref}>
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
}

function ClinicGallerySlider() {
  const [current, setCurrent] = useState(0);

  // auto‑slide every 3 seconds
  useEffect(() => {
    const interval = setInterval(
      () => setCurrent((prev) => (prev + 1) % GALLERY_IMAGES.length),
      3000
    );
    return () => clearInterval(interval);
  }, []);

  const goToPrev = () =>
    setCurrent((prev) =>
      prev === 0 ? GALLERY_IMAGES.length - 1 : prev - 1
    );

  const goToNext = () =>
    setCurrent((prev) => (prev + 1) % GALLERY_IMAGES.length);

  const image = GALLERY_IMAGES[current];

  return (
    <div className="relative h-48 sm:h-56 md:h-64 rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/80">
      <Image src={image.src} alt={image.alt} fill className="object-cover" />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />

      <button
        type="button"
        onClick={goToPrev}
        className="absolute left-3 top-1/2 -translate-y-1/2 z-10 h-8 w-8 rounded-full bg-slate-900/70 border border-slate-700 flex items-center justify-center text-slate-100 hover:bg-slate-800/90 hover:border-sky-500 transition"
      >
        ‹
      </button>

      <button
        type="button"
        onClick={goToNext}
        className="absolute right-3 top-1/2 -translate-y-1/2 z-10 h-8 w-8 rounded-full bg-slate-900/70 border border-slate-700 flex items-center justify-center text-slate-100 hover:bg-slate-800/90 hover:border-sky-500 transition"
      >
        ›
      </button>

      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
        {GALLERY_IMAGES.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setCurrent(index)}
            className={`h-1.5 w-1.5 rounded-full transition ${
              index === current ? "bg-sky-400" : "bg-slate-500"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default function HomePage() {
  // scroll‑in animation helpers
  const heroRight = useInView();
  const services = useInView();
  const stats = useInView();
  const galleryBlock = useInView();
  const appointmentCard = useInView();

  return (
    <main className="relative bg-slate-950 overflow-hidden">
      {/* animated background shapes */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute -top-32 -left-24 h-64 w-64 rounded-full bg-sky-500/20 blur-3xl"
          style={{ animation: "drift 18s ease-in-out infinite" }}
        />
        <div
          className="absolute top-1/2 -right-24 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl"
          style={{ animation: "drift 22s ease-in-out infinite" }}
        />
        <div
          className="absolute bottom-0 left-1/3 h-56 w-56 rounded-full bg-emerald-500/15 blur-3xl"
          style={{ animation: "drift 20s ease-in-out infinite" }}
        />
      </div>

      {/* HERO */}
      <section className="max-w-6xl mx-auto px-4 pt-16 pb-20">
        <div className="grid md:grid-cols-2 gap-14 items-center">
          {/* Left: text */}
          <div>
            <p className="text-xs font-semibold tracking-[0.25em] text-sky-400 mb-4 uppercase">
              Ahlan Medical Center
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-5">
              Premium care,
              <span className="block bg-gradient-to-r from-sky-400 to-violet-400 bg-clip-text text-transparent">
                trusted by families.
              </span>
            </h1>
            <p className="text-sm sm:text-base text-slate-300 mb-7 max-w-xl">
              Multi-specialty clinic providing personalized dental, dermatology,
              pediatrics and general medicine services in a calm, welcoming
              environment.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-gradient-to-r from-sky-500 to-violet-500 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/40 hover:shadow-violet-500/50 transition"
              >
                Book appointment
              </a>
              <a
                href="/treatments"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-slate-700 text-sm font-semibold text-slate-100 hover:border-sky-500 hover:text-sky-400 transition"
              >
                View treatments
              </a>
            </div>

            <div className="flex flex-wrap gap-8 text-xs sm:text-sm text-slate-300">
              <div className="max-w-[190px]">
                <p className="font-semibold text-slate-100 mb-0.5">
                  <AnimatedNumber from={5} to={15} duration={1400} />+ Specialists
                </p>
                <p className="text-slate-400">
                  Experienced doctors across major departments.
                </p>
              </div>
              <div className="max-w-[190px]">
                <p className="font-semibold text-slate-100 mb-0.5">
                  <AnimatedNumber from={1} to={7} duration={1200} /> Days a Week
                </p>
                <p className="text-slate-400">
                  Flexible timings for busy families.
                </p>
              </div>
            </div>
          </div>

          {/* Right: image + card stack */}
          <div
            ref={heroRight.ref}
            className={`relative space-y-4 transition-all duration-700 ${
              heroRight.inView
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            }`}
          >
            {/* main hero image card (floating) */}
            <div
              className="relative h-52 sm:h-64 rounded-3xl border border-slate-800 bg-slate-900/80 overflow-hidden shadow-2xl shadow-black/60"
              style={{ animation: "float-slow 7s ease-in-out infinite" }}
            >
              <Image
                src="/clinic-1.jpg"
                alt="Modern clinic reception and waiting area"
                fill
                className="object-cover"
                priority
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent" />

              <div className="relative h-full w-full flex items-end justify-between px-5 pb-4">
                <div>
                  <p className="text-xs text-slate-100 mb-1">
                    Modern multi-specialty clinic
                  </p>
                  <p className="text-[11px] text-slate-300 max-w-[220px]">
                    Reception and waiting area designed to feel calm and
                    welcoming.
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-sky-300">Sharjah · Dubai</p>
                  <p className="text-[11px] text-slate-300">
                    Easy access and parking
                  </p>
                </div>
              </div>
            </div>

            {/* availability card (floating opposite) */}
            <div
              className="relative rounded-2xl border border-slate-800 bg-slate-900/95 p-5 sm:p-6 shadow-2xl shadow-black/60"
              style={{ animation: "float-slower 7.5s ease-in-out infinite" }}
            >
              <p className="text-xs font-semibold text-sky-400 mb-3">
                Next available slots
              </p>
              <div className="space-y-4 mb-5">
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="text-slate-300">General Physician</span>
                  <span className="text-emerald-400 font-medium">
                    Today · 6:30 PM
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="text-slate-300">Dentistry</span>
                  <span className="text-emerald-400 font-medium">
                    Today · 8:00 PM
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="text-slate-300">Dermatology</span>
                  <span className="text-emerald-400 font-medium">
                    Tomorrow · 4:00 PM
                  </span>
                </div>
              </div>

              <div className="h-px bg-gradient-to-r from-slate-700 via-slate-500/40 to-slate-700 mb-4" />

              <p className="text-xs text-slate-400 mb-2">
                Call our reception or use the online appointment form to confirm
                your visit.
              </p>
              <p className="text-sm font-semibold text-slate-100">
                +971-00-000-0000
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK SERVICES */}
      <section
        ref={services.ref}
        className={`max-w-6xl mx-auto px-4 pb-16 transition-all duration-700 ${
          services.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-100 mb-2">
              Key services at a glance
            </h2>
            <p className="text-sm sm:text-base text-slate-400 max-w-lg">
              From routine checkups to advanced treatments, everything you need
              in one modern clinic.
            </p>
          </div>
          <a
            href="/treatments"
            className="text-xs sm:text-sm font-medium text-sky-300 hover:text-sky-200"
          >
            See all treatments →
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-6 text-sm">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 flex gap-4">
            <div className="flex-shrink-0 h-12 w-12 rounded-2xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center">
              <span className="text-sky-300 text-xl">🩺</span>
            </div>
            <div>
              <p className="text-sky-300 font-semibold mb-1.5 text-base">
                General Medicine
              </p>
              <p className="text-slate-300 mb-2">
                Fever, flu, diabetes, BP and long-term health management with
                experienced physicians.
              </p>
              <p className="text-[11px] text-slate-500">
                Ideal for everyday health concerns and follow-up visits.
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 flex gap-4">
            <div className="flex-shrink-0 h-12 w-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
              <span className="text-emerald-300 text-xl">🦷</span>
            </div>
            <div>
              <p className="text-sky-300 font-semibold mb-1.5 text-base">
                Dental Care
              </p>
              <p className="text-slate-300 mb-2">
                Cleaning, fillings, root canals and cosmetic smile makeovers in
                a calm setting.
              </p>
              <p className="text-[11px] text-slate-500">
                From routine clean-ups to advanced restorative treatments.
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 flex gap-4">
            <div className="flex-shrink-0 h-12 w-12 rounded-2xl bg-violet-500/10 border border-violet-500/30 flex items-center justify-center">
              <span className="text-violet-300 text-xl">🌿</span>
            </div>
            <div>
              <p className="text-sky-300 font-semibold mb-1.5 text-base">
                Dermatology
              </p>
              <p className="text-slate-300 mb-2">
                Acne, pigmentation, hair fall and aesthetic skin treatments
                tailored to your needs.
              </p>
              <p className="text-[11px] text-slate-500">
                Medical and cosmetic care for healthy, confident skin.
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 flex gap-4">
            <div className="flex-shrink-0 h-12 w-12 rounded-2xl bg-pink-500/10 border border-pink-500/30 flex items-center justify-center">
              <span className="text-pink-300 text-xl">👶</span>
            </div>
            <div>
              <p className="text-sky-300 font-semibold mb-1.5 text-base">
                Pediatrics
              </p>
              <p className="text-slate-300 mb-2">
                Vaccinations, growth checks and child-friendly consultations for
                every stage.
              </p>
              <p className="text-[11px] text-slate-500">
                Designed for infants, toddlers and school‑age children.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section
        ref={stats.ref}
        className={`max-w-6xl mx-auto px-4 pb-16 transition-all duration-700 ${
          stats.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-100 mb-4">
              Why families choose Ahlan Clinic
            </h2>

            <div className="relative h-52 sm:h-60 md:h-64 rounded-3xl overflow-hidden border border-slate-800 bg-slate-900/80 mb-5 shadow-xl shadow-black/40">
              <Image
                src="/clinic-2.jpg"
                alt="Families visiting Ahlan Clinic"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/10 to-transparent" />
            </div>

            <ul className="space-y-3 text-sm sm:text-base text-slate-300">
              <li className="flex gap-2">
                <span className="mt-[6px] h-1.5 w-1.5 rounded-full bg-sky-400" />
                Transparent explanations before each procedure.
              </li>
              <li className="flex gap-2">
                <span className="mt-[6px] h-1.5 w-1.5 rounded-full bg-sky-400" />
                Strict hygiene protocols and sterilization standards.
              </li>
              <li className="flex gap-2">
                <span className="mt-[6px] h-1.5 w-1.5 rounded-full bg-sky-400" />
                Flexible timings and easy appointment booking.
              </li>
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-5 text-xs sm:text-sm">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
              <p className="text-[11px] text-slate-400 mb-1">
                Patient satisfaction
              </p>
              <p className="text-2xl sm:text-3xl font-semibold text-emerald-400 mb-1">
                <AnimatedNumber from={3.5} to={4.8} duration={1600} decimals={1} />
                /5
              </p>
              <p className="text-slate-400">
                Based on recent online reviews and feedback.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
              <p className="text-[11px] text-slate-400 mb-1">
                Average wait time
              </p>
              <p className="text-2xl sm:text-3xl font-semibold text-emerald-400 mb-1">
                &lt;{" "}
                <AnimatedNumber from={25} to={15} duration={1600} />
                {" "}min
              </p>
              <p className="text-slate-400">
                Efficient scheduling to respect your time.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 col-span-2">
              <p className="text-[11px] text-slate-400 mb-1">
                Location &amp; access
              </p>
              <p className="text-sm sm:text-base text-slate-300">
                Conveniently located between Sharjah and Dubai with parking and
                easy access for families and elderly patients.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MINI GALLERY + CONTACT PREVIEW */}
      <section className="max-w-6xl mx-auto px-4 pb-20 grid lg:grid-cols-2 gap-12">
        <div
          ref={galleryBlock.ref}
          className={`transition-all duration-700 ${
            galleryBlock.inView
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-6"
          }`}
        >
          <h2 className="text-2xl sm:text-3xl font-semibold text-slate-100 mb-3">
            A quick look inside the clinic
          </h2>
          <p className="text-sm sm:text-base text-slate-300 mb-5 max-w-lg">
            Modern reception, comfortable waiting areas and well-equipped
            treatment rooms designed to put you at ease.
          </p>

          <div className="relative mt-2">
            <ClinicGallerySlider />
          </div>

          <a
            href="/gallery"
            className="mt-4 inline-flex text-xs sm:text-sm font-medium text-sky-300 hover:text-sky-200"
          >
            View full gallery →
          </a>
        </div>

        <div
          ref={appointmentCard.ref}
          className={`rounded-2xl border border-slate-800 bg-slate-900/80 p-7 sm:p-9 transition-all duration-700 ${
            appointmentCard.inView
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-6"
          }`}
        >
          <h3 className="text-base sm:text-lg font-semibold text-slate-100 mb-3">
            Need an appointment?
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 mb-5">
            Call our reception or use the online form to request a suitable
            time. Our team will confirm your visit shortly.
          </p>
          <div className="space-y-2 text-sm mb-5">
            <p className="text-slate-100 font-medium">+971-00-000-0000</p>
            <p className="text-slate-400 text-xs">
              Sunday to Thursday · 10:00 AM – 10:00 PM
            </p>
          </div>
          <a
            href="/contact"
            className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-gradient-to-r from-sky-500 to-violet-500 text-xs sm:text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/30 hover:shadow-violet-500/30 transition"
          >
            Go to appointment form
          </a>
        </div>
      </section>

      <BottomStrip />
    </main>
  );
}
