"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import BottomStrip from "@/components/BottomStrip";

const DOCTORS = [
  {
    name: "Dr. Ayesha Khan",
    role: "Consultant General Physician",
    summary:
      "Experienced in managing diabetes, blood pressure, thyroid disorders and routine adult health checks.",
    experience: "10+ years experience",
    languages: "English, Urdu, Hindi",
    rating: 4.9,
    reviewsCount: 120,
    nextAvailable: "Today • 6:30 PM",
    department: "General Medicine",
  },
  {
    name: "Dr. Omar Siddiqui",
    role: "Specialist Dentist",
    summary:
      "Focuses on painless root canals, cosmetic fillings and smile makeover treatments for adults and teens.",
    experience: "8+ years experience",
    languages: "English, Arabic, Urdu",
    rating: 4.8,
    reviewsCount: 95,
    nextAvailable: "Tomorrow • 4:00 PM",
    department: "Dentistry",
  },
  {
    name: "Dr. Sara Al-Mansoori",
    role: "Consultant Dermatologist",
    summary:
      "Treats acne, hair fall, pigmentation and offers tailored skincare plans and minor aesthetic procedures.",
    experience: "9+ years experience",
    languages: "English, Arabic",
    rating: 4.9,
    reviewsCount: 140,
    nextAvailable: "Today • 5:15 PM",
    department: "Dermatology",
  },
  {
    name: "Dr. Hamza Raza",
    role: "Specialist Pediatrician",
    summary:
      "Cares for newborns to teenagers, with a focus on vaccinations, nutrition and growth concerns.",
    experience: "7+ years experience",
    languages: "English, Urdu, Hindi",
    rating: 4.7,
    reviewsCount: 88,
    nextAvailable: "Tomorrow • 11:00 AM",
    department: "Pediatrics",
  },
  // extra doctors
  {
    name: "Dr. Nadia Rehman",
    role: "Consultant Gynecologist & Obstetrician",
    summary:
      "Supports women through pregnancy care, hormonal concerns and routine wellness checkups.",
    experience: "11+ years experience",
    languages: "English, Urdu, Punjabi",
    rating: 4.9,
    reviewsCount: 132,
    nextAvailable: "Today • 8:00 PM",
    department: "Gynecology",
  },
  {
    name: "Dr. Bilal Ahmed",
    role: "Consultant Cardiologist",
    summary:
      "Specializes in heart health, chest pain evaluation and long-term cardiac rehabilitation plans.",
    experience: "12+ years experience",
    languages: "English, Urdu",
    rating: 4.8,
    reviewsCount: 110,
    nextAvailable: "This week • By appointment",
    department: "Cardiology",
  },
  {
    name: "Dr. Hira Qureshi",
    role: "Consultant Psychiatrist",
    summary:
      "Helps adults and young people with anxiety, depression, sleep issues and stress-related concerns.",
    experience: "6+ years experience",
    languages: "English, Urdu",
    rating: 4.9,
    reviewsCount: 75,
    nextAvailable: "Today • 9:00 PM (online)",
    department: "Psychiatry",
  },
];

// map index 0–8 to clinic-1..clinic-9 (first 6 .jpg, last 3 .png)
function getDoctorImageSrc(index: number): string {
  const num = index + 1; // 1..9
  if (num <= 6) return `/clinic-${num}.jpg`;
  return `/clinic-${num}.png`;
}

// simple hook like on Home/About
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

export default function DoctorsPage() {
  const router = useRouter();
  const [selectedDoctor, setSelectedDoctor] = useState<(typeof DOCTORS)[0] | null>(null);

  const gridInView = useInView();

  const handleBookClick = (e?: React.MouseEvent, doctor?: (typeof DOCTORS)[0]) => {
    if (e) e.stopPropagation();
    // You could also pass doctor name via query in the future
    router.push("/book-appointment");
  };

  return (
    <main className="bg-slate-950">
      <section className="max-w-6xl mx-auto px-4 py-12">
        <p className="text-xs font-semibold tracking-[0.2em] text-sky-400 mb-3 uppercase">
          Our Doctors
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-100 mb-4">
          Meet the team that cares for your family
        </h1>
        <p className="text-sm sm:text-base text-slate-300 mb-8 max-w-2xl">
          Our doctors bring together experience from reputable hospitals and
          clinics, but what patients appreciate most is the time they take to
          listen and explain every step of your care.
        </p>

        {/* doctors grid with scroll-in animation */}
        <div
          ref={gridInView.ref}
          className={`grid sm:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-700 ${
            gridInView.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {DOCTORS.map((doc, index) => (
            <article
              key={doc.name}
              onClick={() => setSelectedDoctor(doc)}
              className="group cursor-pointer rounded-2xl border border-slate-800 bg-slate-900/80 p-5 flex flex-col justify-between hover:border-sky-500 hover:-translate-y-1 transition duration-200"
              style={{
                transitionDelay: gridInView.inView ? `${index * 60}ms` : "0ms",
              }}
            >
              {/* top row: avatar + name/role */}
              <div className="flex items-start gap-4 mb-4">
                {/* avatar using clinic images, slightly larger */}
                <div className="relative h-16 w-16 rounded-full bg-slate-800 overflow-hidden flex items-center justify-center text-slate-400 text-xs">
                  <Image
                    src={getDoctorImageSrc(index)}
                    alt={doc.name}
                    fill
                    className="object-cover"
                  />
                </div>

                <div>
                  <p className="text-sm font-semibold text-slate-100">
                    {doc.name}
                  </p>
                  <p className="text-xs text-sky-300 mb-1">{doc.role}</p>

                  {/* rating row */}
                  <div className="flex items-center gap-1 text-[11px] text-amber-300">
                    <span>★</span>
                    <span>{doc.rating}</span>
                    <span className="text-slate-400">
                      ({doc.reviewsCount} reviews)
                    </span>
                  </div>
                </div>
              </div>

              {/* summary */}
              <p className="text-xs text-slate-300 mb-4 line-clamp-3 group-hover:line-clamp-none transition-all duration-200">
                {doc.summary}
              </p>

              {/* meta info */}
              <div className="mt-auto space-y-3">
                <div className="flex flex-wrap gap-3 text-[11px] text-slate-400">
                  <p>{doc.experience}</p>
                  <p>Speaks: {doc.languages}</p>
                </div>

                {/* availability + CTA */}
                <div className="flex items-center justify-between gap-3 text-[11px]">
                  <div className="flex flex-col">
                    <span className="text-slate-400">Next available</span>
                    <span className="text-slate-100">
                      {doc.nextAvailable}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => handleBookClick(e, doc)}
                    className="inline-flex items-center justify-center rounded-full bg-sky-500 px-3 py-1 text-[11px] font-medium text-slate-950 hover:bg-sky-400 transition group-hover:shadow-[0_0_20px_rgba(56,189,248,0.45)]"
                  >
                    Book appointment
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="text-xs text-slate-400 mt-6">
          Note: This is a sample team listing for website demonstration. Replace
          names, roles, experience and availability with your actual clinic
          details.
        </p>
      </section>

      <BottomStrip />

      {/* Doctor detail modal */}
      {selectedDoctor && (
        <div
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm flex items-center justify-center px-4"
          onClick={() => setSelectedDoctor(null)}
        >
          <div
            className="relative w-full max-w-xl rounded-3xl border border-slate-700 bg-slate-900/95 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              type="button"
              onClick={() => setSelectedDoctor(null)}
              className="absolute top-4 right-4 z-10 rounded-full bg-slate-900/80 px-2.5 py-1 text-sm text-slate-200 hover:bg-slate-800"
            >
              ✕
            </button>

            <div className="p-6 sm:p-7 space-y-5">
              {/* header: bigger avatar + name */}
              <div className="flex items-start gap-4">
                <div className="relative h-18 w-18 sm:h-20 sm:w-20 rounded-full bg-slate-800 overflow-hidden flex items-center justify-center">
                  <Image
                    src={getDoctorImageSrc(
                      DOCTORS.findIndex((d) => d.name === selectedDoctor.name)
                    )}
                    alt={selectedDoctor.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-base sm:text-lg font-semibold text-slate-100">
                    {selectedDoctor.name}
                  </p>
                  <p className="text-xs sm:text-sm text-sky-300 mb-1">
                    {selectedDoctor.role}
                  </p>
                  <div className="flex items-center gap-2 text-[11px] text-amber-300">
                    <span>★</span>
                    <span>{selectedDoctor.rating}</span>
                    <span className="text-slate-400">
                      ({selectedDoctor.reviewsCount} reviews)
                    </span>
                  </div>
                </div>
              </div>

              {/* detailed info */}
              <div className="space-y-3 text-xs sm:text-sm text-slate-300">
                <p>{selectedDoctor.summary}</p>
                <p>
                  <span className="text-slate-400">Experience: </span>
                  {selectedDoctor.experience}
                </p>
                <p>
                  <span className="text-slate-400">Department: </span>
                  {selectedDoctor.department}
                </p>
                <p>
                  <span className="text-slate-400">Languages: </span>
                  {selectedDoctor.languages}
                </p>
                <p>
                  <span className="text-slate-400">Next available: </span>
                  <span className="text-emerald-400">
                    {selectedDoctor.nextAvailable}
                  </span>
                </p>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedDoctor(null)}
                  className="text-[11px] sm:text-xs text-slate-300 hover:text-slate-100"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={(e) => handleBookClick(e, selectedDoctor)}
                  className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-sky-500 to-violet-500 px-4 py-1.5 text-[11px] sm:text-xs font-semibold text-slate-950 shadow-lg shadow-sky-500/30 hover:shadow-violet-500/30 transition"
                >
                  Book appointment
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
