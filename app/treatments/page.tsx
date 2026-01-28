"use client";

import { useEffect, useRef, useState } from "react";
import BottomStrip from "@/components/BottomStrip";

type Treatment = {
  name: string;
  dept: string;
  summary: string;
  startingPrice: number;
  image: string;
  details?: string;
};

const TREATMENTS: Treatment[] = [
  {
    name: "General Consultation",
    dept: "Family Medicine",
    summary: "Short visit to review symptoms and vitals.",
    startingPrice: 25,
    image: "/clinic-1.jpg",
    details:
      "A focused appointment where the doctor listens to your concerns, checks vitals like blood pressure and pulse, and explains a clear plan for medicines, tests or lifestyle changes.",
  },
  {
    name: "Dental Cleaning",
    dept: "Dentistry",
    summary: "Scaling and polishing for healthier gums.",
    startingPrice: 40,
    image: "/clinic-2.jpg",
    details:
      "Professional scaling removes plaque and tartar that brushing cannot reach, helping reduce bleeding gums, bad breath and long-term gum disease risk.",
  },
  {
    name: "Root Canal & Crown",
    dept: "Dentistry",
    summary: "Save painful teeth with modern care.",
    startingPrice: 180,
    image: "/clinic-3.jpg",
    details:
      "Step-by-step treatment to clean infection from inside the tooth, relieve pain and seal it with a crown so you can chew comfortably again.",
  },
  {
    name: "Skin & Acne Clinic",
    dept: "Dermatology",
    summary: "Plans for acne and marks.",
    startingPrice: 60,
    image: "/clinic-4.jpg",
    details:
      "Doctor-guided treatment using prescription creams, tablets or procedures to control active acne and fade marks over time.",
  },
  {
    name: "Hair Fall Treatment",
    dept: "Dermatology",
    summary: "Assessment for hair thinning.",
    startingPrice: 70,
    image: "/clinic-5.jpg",
    details:
      "Detailed review of your hair loss pattern, lifestyle and medical history to choose the right medicines, supplements or tests.",
  },
  {
    name: "Children’s Checkup",
    dept: "Pediatrics",
    summary: "Growth and vaccination review.",
    startingPrice: 30,
    image: "/clinic-6.jpg",
    details:
      "A calm, child-friendly visit to track growth, discuss feeding or school issues and plan upcoming vaccines.",
  },
  {
    name: "Women’s Health Visit",
    dept: "Gynecology",
    summary: "Routine women’s health consult.",
    startingPrice: 50,
    image: "/clinic-7.png",
    details:
      "Private consultation for period concerns, hormonal issues, pre-pregnancy counselling or routine checkups.",
  },
  {
    name: "Lab Screening Panel",
    dept: "Laboratory",
    summary: "Basic health blood tests.",
    startingPrice: 45,
    image: "/clinic-8.png",
    details:
      "A bundle of common blood tests for sugar, cholesterol, blood counts and related markers to screen your general health.",
  },
];

// price count-up hook
function useCountUp(target: number, duration = 800) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let frame: number;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const current = Math.round(progress * target);
      setValue(current);
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);

  return value;
}

// scroll-in hook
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

function TreatmentCard({
  item,
  onOpen,
  index,
  gridInView,
  onViewDetails,
}: {
  item: Treatment;
  onOpen: () => void;
  index: number;
  gridInView: { inView: boolean };
  onViewDetails: () => void;
}) {
  const animatedPrice = useCountUp(item.startingPrice);

  return (
    <article
      onClick={onOpen}
      className="group cursor-pointer rounded-2xl border border-slate-800 bg-slate-900/80 overflow-hidden hover:border-sky-500/60 hover:shadow-xl hover:shadow-sky-500/10 transition"
      style={{
        transition: "opacity 0.6s ease-out, transform 0.6s ease-out",
        transitionDelay: gridInView.inView ? `${index * 70}ms` : "0ms",
        opacity: gridInView.inView ? 1 : 0,
        transform: gridInView.inView
          ? "translateY(0) scale(1)"
          : "translateY(10px) scale(0.97)",
      }}
    >
      <div className="relative h-40 sm:h-44 w-full overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="h-full w-full object-cover group-hover:scale-105 transition duration-300"
        />
        <span className="absolute top-3 left-3 rounded-full bg-slate-950/80 px-2 py-0.5 text-[11px] font-medium text-sky-300">
          {item.dept}
        </span>
      </div>

      <div className="p-4 flex flex-col gap-3">
        <div>
          <h2 className="text-sm sm:text-base font-semibold text-slate-100 mb-1">
            {item.name}
          </h2>
          <p className="text-xs text-slate-300">{item.summary}</p>
        </div>

        <div className="mt-1 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[11px] text-slate-400">Starting from</span>
            <span className="text-base font-semibold text-sky-300">
              ${animatedPrice}
            </span>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onViewDetails();
            }}
            className="inline-flex items-center rounded-full bg-slate-800 px-3 py-1 text-[11px] font-medium text-slate-100 hover:bg-slate-700 transition"
          >
            View details
          </button>
        </div>
      </div>
    </article>
  );
}

function TreatmentModal({
  item,
  onClose,
}: {
  item: Treatment | null;
  onClose: () => void;
}) {
  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm flex items-center justify-center px-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-3xl border border-slate-700 bg-slate-900/95 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-64 w-full overflow-hidden">
          <img
            src={item.image}
            alt={item.name}
            className="h-full w-full object-cover"
          />
          <span className="absolute top-4 left-4 rounded-full bg-slate-950/80 px-3 py-1 text-[11px] font-medium text-sky-300">
            {item.dept}
          </span>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2">
              <h2 className="text-xl font-semibold text-slate-100">
                {item.name}
              </h2>
              <p className="text-xs sm:text-sm text-slate-300">
                {item.details || item.summary}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="text-slate-400 hover:text-slate-200 text-base"
            >
              ✕
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-col">
              <span className="text-[11px] text-slate-400">Starting from</span>
              <span className="text-2xl font-semibold text-sky-300">
                ${item.startingPrice}
              </span>
            </div>
            <a
              href="/contact"
              className="inline-flex items-center rounded-full bg-sky-500 px-5 py-2 text-xs sm:text-sm font-medium text-slate-950 hover:bg-sky-400 transition"
            >
              Book this treatment
            </a>
          </div>

          <p className="text-[11px] text-slate-500">
            Final pricing may change based on doctor advice, extra tests or
            additional procedures discussed during your visit.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function TreatmentsPage() {
  const [selectedTreatment, setSelectedTreatment] = useState<Treatment | null>(
    null
  );

  const gridInView = useInView();

  const handleViewDetails = () => {
    const note = document.getElementById("treatments-note");
    if (note) {
      note.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <main className="bg-slate-950">
      <section className="max-w-6xl mx-auto px-4 py-12">
        <p className="text-xs font-semibold tracking-[0.2em] text-sky-400 mb-3 uppercase">
          Treatments & Services
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold mb-4 text-slate-100">
          Focused care, clear pricing
        </h1>
        <p className="text-sm sm:text-base text-slate-300 mb-8 max-w-2xl">
          Browse our core treatments. Each service is handled by a specialist
          team so you know exactly what to expect.
        </p>

        <div
          ref={gridInView.ref}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {TREATMENTS.map((item, index) => (
            <TreatmentCard
              key={item.name}
              item={item}
              index={index}
              gridInView={gridInView}
              onOpen={() => setSelectedTreatment(item)}
              onViewDetails={handleViewDetails}
            />
          ))}
        </div>

        <p
          id="treatments-note"
          className="text-xs text-slate-400 mt-6 scroll-mt-24"
        >
          Note: Prices shown are sample starting points for demonstration. Adjust
          them to match your clinic&apos;s actual pricing.
        </p>
      </section>

      <BottomStrip />

      <TreatmentModal
        item={selectedTreatment}
        onClose={() => setSelectedTreatment(null)}
      />
    </main>
  );
}
