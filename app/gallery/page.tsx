"use client";

import { useEffect, useRef, useState } from "react";
import BottomStrip from "@/components/BottomStrip";

type GalleryItem = {
  label: string;
  image: string;
};

const GALLERY_ITEMS: GalleryItem[] = [
  {
    label: "Reception & Waiting Area",
    image: "/clinic-1.jpg",
  },
  {
    label: "Dental Operatory",
    image: "/clinic-2.jpg",
  },
  {
    label: "Dermatology Room",
    image: "/clinic-3.jpg",
  },
  {
    label: "Pediatrics Corner",
    image: "/clinic-4.jpg",
  },
  {
    label: "Laboratory",
    image: "/clinic-5.jpg",
  },
  {
    label: "Exterior View",
    image: "/clinic-6.jpg",
  },
  {
    label: "Clinic Interior Detail 1",
    image: "/clinic-7.png",
  },
  {
    label: "Clinic Interior Detail 2",
    image: "/clinic-8.png",
  },
  {
    label: "Clinic Interior Detail 3",
    image: "/clinic-9.png",
  },
];

// scroll-in hook (same pattern as Treatments)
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

export default function GalleryPage() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const hasActive = activeIndex !== null;

  const closeModal = () => setActiveIndex(null);

  const showNext = () => {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex + 1) % GALLERY_ITEMS.length);
  };

  const showPrev = () => {
    if (activeIndex === null) return;
    setActiveIndex(
      (activeIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  };

  // Esc / arrows
  useEffect(() => {
    if (!hasActive) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowRight") showNext();
      if (e.key === "ArrowLeft") showPrev();
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [hasActive, activeIndex]);

  const gridInView = useInView();

  return (
    <main className="bg-slate-950">
      <section className="max-w-6xl mx-auto px-4 py-12">
        <h1 className="text-3xl sm:text-4xl font-bold mb-4">
          Clinic{" "}
          <span className="bg-gradient-to-r from-sky-400 to-violet-400 bg-clip-text text-transparent">
            Gallery
          </span>
        </h1>
        <p className="text-sm sm:text-base text-slate-300 mb-8 max-w-2xl">
          A quick look at our clinic environment. As you add more real photos,
          this gallery will reflect your reception, treatment rooms and spaces.
        </p>

        <div
          ref={gridInView.ref}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {GALLERY_ITEMS.map((item, index) => (
            <button
              key={item.label}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="group relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/70 h-56 sm:h-64 cursor-pointer transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-sky-500/20"
              style={{
                transition: "opacity 0.6s ease-out, transform 0.6s ease-out",
                transitionDelay: gridInView.inView ? `${index * 70}ms` : "0ms",
                opacity: gridInView.inView ? 1 : 0,
                transform: gridInView.inView
                  ? "translateY(0) scale(1)"
                  : "translateY(10px) scale(0.97)",
              }}
            >
              <img
                src={item.image}
                alt={item.label}
                className="h-full w-full object-cover transform transition-transform duration-500 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/40 to-transparent opacity-90 group-hover:from-sky-950/90 group-hover:via-violet-900/40 transition-colors duration-300" />

              <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-3">
                <p className="text-sm sm:text-base font-semibold text-slate-50">
                  {item.label}
                </p>
                <span className="text-[10px] uppercase tracking-[0.15em] text-sky-300 opacity-0 group-hover:opacity-100 transform group-hover:translate-y-0 translate-y-1 transition-all duration-300">
                  Open
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <BottomStrip />

      {/* lightbox modal */}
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
              <img
                src={GALLERY_ITEMS[activeIndex].image}
                alt={GALLERY_ITEMS[activeIndex].label}
                className="h-full w-full object-cover"
              />

              {/* label overlay */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/95 via-slate-900/50 to-transparent p-4 flex items-center justify-between gap-4">
                <p className="text-sm sm:text-base font-semibold text-slate-50">
                  {GALLERY_ITEMS[activeIndex].label}
                </p>
                <span className="text-[11px] text-slate-400">
                  {activeIndex + 1} / {GALLERY_ITEMS.length}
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
