"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import BottomStrip from "@/components/BottomStrip";

const ABOUT_IMAGES = [
  {
    src: "/clinic-7.png",
    alt: "Main clinic view",
    label: "Main clinic image",
  },
  {
    src: "/clinic-8.png",
    alt: "Reception and waiting area",
    label: "Reception / waiting area",
  },
  {
    src: "/clinic-9.png",
    alt: "Clinic interior",
    label: "Clinic interior",
  },
];

// same pattern as on Home page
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

export default function AboutPage() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const hasActive = activeIndex !== null;

  const closeModal = () => setActiveIndex(null);

  const showNext = () => {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex + 1) % ABOUT_IMAGES.length);
  };

  const showPrev = () => {
    if (activeIndex === null) return;
    setActiveIndex(
      (activeIndex - 1 + ABOUT_IMAGES.length) % ABOUT_IMAGES.length
    );
  };

  // animation refs – each block can animate differently
  const collage = useInView();
  const storyCard = useInView();
  const highlights = useInView();
  const missionVision = useInView();
  const glanceCard = useInView();

  return (
    <main className="bg-slate-950">
      <section className="max-w-5xl mx-auto px-4 py-12">
        {/* Intro badge + title */}
        <p className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-sky-400 mb-3 uppercase">
          <span className="text-base">🏥</span>
          <span>About Ahlan Medical Center</span>
        </p>

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-100 mb-5 max-w-2xl">
          A neighborhood clinic with specialist-level care
        </h1>

        {/* Flowing image collage WITH real images */}
        <div
          ref={collage.ref}
          className={`mb-8 grid grid-cols-2 gap-3 sm:gap-4 transition-all duration-700 ${
            collage.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ transitionDelay: "120ms" }}
        >
          {/* Left big image (clinic-7) – fixed aspect ratio so no height jump */}
          <button
            type="button"
            onClick={() => setActiveIndex(0)}
            className="col-span-2 sm:col-span-1 relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/50 group flex items-center justify-center"
          >
            <div className="relative w-full pt-[65%]">
              {/* 65% gives stable height; image fills this box */}
              <Image
                src="/clinic-7.png"
                alt="Main clinic"
                fill
                className="absolute inset-0 object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-80 group-hover:from-sky-950/70 transition-colors duration-300" />
            <p className="pointer-events-none absolute bottom-2 left-3 text-[11px] sm:text-xs text-slate-100">
              Main clinic image
            </p>
          </button>

          {/* Right: two stacked images (clinic-8, clinic-9) */}
          <div className="col-span-2 sm:col-span-1 flex flex-col justify-center gap-3 sm:gap-4">
            {/* clinic-8 */}
            <button
              type="button"
              onClick={() => setActiveIndex(1)}
              className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/50 group flex items-center justify-center translate-y-1 sm:translate-y-2"
            >
              <div className="relative w-full pt-[55%]">
                <Image
                  src="/clinic-8.png"
                  alt="Reception / waiting area"
                  fill
                  className="absolute inset-0 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-80 group-hover:from-sky-950/70 transition-colors duration-300" />
              <p className="pointer-events-none absolute bottom-2 left-3 text-[11px] sm:text-xs text-slate-100">
                Reception / waiting area
              </p>
            </button>

            {/* clinic-9 with small margin */}
            <button
              type="button"
              onClick={() => setActiveIndex(2)}
              className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/40 group flex items-center justify-center -translate-y-1 sm:-translate-y-2 mt-1"
            >
              <div className="relative w-full pt-[55%]">
                <Image
                  src="/clinic-9.png"
                  alt="Clinic interior"
                  fill
                  className="absolute inset-0 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-80 group-hover:from-sky-950/70 transition-colors duration-300" />
              <p className="pointer-events-none absolute bottom-2 left-3 text-[11px] sm:text-xs text-slate-100">
                Clinic interior
              </p>
            </button>
          </div>
        </div>

        {/* Main story */}
        <div
          ref={storyCard.ref}
          className={`rounded-2xl border border-slate-800 bg-slate-900/60 p-5 sm:p-6 max-w-2xl space-y-4 transition-all duration-700 ${
            storyCard.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ transitionDelay: "220ms" }}
        >
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Ahlan Medical Center was created with one simple idea: make quality
            healthcare easy, clear and comfortable for families who are tired of
            crowded hospitals and rushed consultations. Our team of experienced
            physicians, dentists and dermatologists work together under one roof
            so you don&apos;t have to visit multiple clinics for everyday care.
          </p>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            From the moment you walk in, our reception team, nurses and doctors
            focus on listening first, then explaining your options in simple
            language. Whether it&apos;s a routine checkup, your child&apos;s
            vaccination, a skin concern or a dental procedure, we aim to make the
            experience as stress-free as possible for you and your family.
          </p>

          <div className="flex flex-wrap gap-3 text-[11px] sm:text-xs text-slate-400">
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-800/70 px-3 py-1">
              😊 Friendly staff
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-800/70 px-3 py-1">
              🧸 Child‑friendly spaces
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-800/70 px-3 py-1">
              🧼 Clean & calm environment
            </span>
          </div>
        </div>

        {/* 3-column highlights */}
        <div
          ref={highlights.ref}
          className={`grid sm:grid-cols-3 gap-4 mt-10 mb-10 text-sm transition-all duration-700 ${
            highlights.inView
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-6"
          }`}
          style={{ transitionDelay: "280ms" }}
        >
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 hover:border-sky-500/60 hover:bg-slate-900 transition">
            <p className="text-xs text-slate-400 mb-1 flex items-center gap-1">
              <span>🎯</span>
              <span>Our focus</span>
            </p>
            <p className="font-semibold text-slate-100 mb-1">
              Preventive and family care
            </p>
            <p className="text-xs text-slate-300">
              Early diagnosis, regular monitoring and guidance to keep you
              healthy, not just treat illness.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 hover:border-sky-500/60 hover:bg-slate-900 transition">
            <p className="text-xs text-slate-400 mb-1 flex items-center gap-1">
              <span>🛋️</span>
              <span>Our environment</span>
            </p>
            <p className="font-semibold text-slate-100 mb-1">
              Calm, clean and welcoming
            </p>
            <p className="text-xs text-slate-300">
              A modern clinic with separate waiting zones for families and
              individuals, designed for comfort and privacy.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 hover:border-sky-500/60 hover:bg-slate-900 transition">
            <p className="text-xs text-slate-400 mb-1 flex items-center gap-1">
              <span>🤝</span>
              <span>Our promise</span>
            </p>
            <p className="font-semibold text-slate-100 mb-1">
              Clear communication
            </p>
            <p className="text-xs text-slate-300">
              No unnecessary tests, no confusing medical jargon—just honest
              recommendations and transparent pricing.
            </p>
          </div>
        </div>

        {/* Mission & vision */}
        <div
          ref={missionVision.ref}
          className={`grid md:grid-cols-2 gap-8 mb-10 transition-all duration-700 ${
            missionVision.inView
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-6"
          }`}
          style={{ transitionDelay: "340ms" }}
        >
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <h2 className="text-lg font-semibold text-slate-100 mb-2 flex items-center gap-2">
              <span>🎯</span>
              <span>Our mission</span>
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              To provide accessible, high-quality medical, dental and skincare
              services under one roof, using evidence-based medicine and modern
              equipment, while treating every patient with empathy and respect.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <h2 className="text-lg font-semibold text-slate-100 mb-2 flex items-center gap-2">
              <span>🌟</span>
              <span>Our vision</span>
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              To become the trusted first point of contact for families in our
              community whenever they think about their health—whether they need
              quick advice, a second opinion or long-term follow-up.
            </p>
          </div>
        </div>

        {/* Simple “at a glance” info */}
        <div
          ref={glanceCard.ref}
          className={`rounded-2xl border border-slate-800 bg-slate-900/80 p-5 sm:p-6 transition-all duration-700 ${
            glanceCard.inView
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-6"
          }`}
          style={{ transitionDelay: "380ms" }}
        >
          <h2 className="text-base sm:text-lg font-semibold text-slate-100 mb-3 flex items-center gap-2">
            <span>📋</span>
            <span>Ahlan Medical Center at a glance</span>
          </h2>
          <div className="grid sm:grid-cols-3 gap-4 text-xs sm:text-sm">
            <div>
              <p className="text-slate-400 mb-1">Key departments</p>
              <p className="text-slate-200">
                General Medicine, Dentistry, Dermatology, Pediatrics, Lab &
                Diagnostics.
              </p>
            </div>
            <div>
              <p className="text-slate-400 mb-1">Languages we speak</p>
              <p className="text-slate-200">
                English, Arabic, Urdu/Hindi (so you can explain your concerns
                comfortably).
              </p>
            </div>
            <div>
              <p className="text-slate-400 mb-1">Timings</p>
              <p className="text-slate-200">
                Open 7 days a week with extended evening hours for working
                professionals.
              </p>
            </div>
          </div>
        </div>
      </section>

      <BottomStrip />

      {/* Lightbox modal for images */}
      {hasActive && activeIndex !== null && (
        <div
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm flex items-center justify-center px-4"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-4xl rounded-3xl border border-slate-700 bg-slate-900/95 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              type="button"
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 rounded-full bg-slate-900/80 px-2.5 py-1 text-sm text-slate-200 hover:bg-slate-800"
            >
              ✕
            </button>

            {/* Image */}
            <div className="relative h-[60vh] w-full">
              <Image
                src={ABOUT_IMAGES[activeIndex].src}
                alt={ABOUT_IMAGES[activeIndex].alt}
                fill
                className="object-cover"
              />

              {/* label overlay */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/95 via-slate-900/50 to-transparent p-4 flex items-center justify-between gap-4">
                <p className="text-sm sm:text-base font-semibold text-slate-50">
                  {ABOUT_IMAGES[activeIndex].label}
                </p>
                <span className="text-[11px] text-slate-400">
                  {activeIndex + 1} / {ABOUT_IMAGES.length}
                </span>
              </div>

              {/* prev / next buttons */}
              <button
                type="button"
                onClick={showPrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-slate-900/80 p-2 text-slate-100 hover:bg-slate-800 transition"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={showNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-slate-900/80 p-2 text-slate-100 hover:bg-slate-800 transition"
              >
                ›
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
