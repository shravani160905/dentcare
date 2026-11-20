// app/treatments/page.tsx
"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import InteractiveToothMap from "@/components/treatments/InteractiveToothMap";
import BookingModal from "@/components/booking/BookingModal";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Sparkles,
  Stethoscope,
} from "lucide-react";

interface TreatmentCardItem {
  title: string;
  category: string;
  duration: string;
  description: string;
  highlights: string[];
}

const ALL_CLINIC_TREATMENTS: TreatmentCardItem[] = [
  {
    title: "Dental Implants Consultation",
    category: "Missing Teeth Replacement",
    duration: "45 – 60 mins",
    description:
      "Permanent, natural-looking titanium tooth replacements that restore full chewing strength without affecting neighboring teeth.",
    highlights: [
      "Biocompatible titanium & zirconia crowns",
      "Digital X-ray bone & bite planning",
      "Long-lasting fixed solution",
    ],
  },
  {
    title: "Painless Single-Visit Root Canal (RCT)",
    category: "Toothache & Nerve Care",
    duration: "45 – 60 mins",
    description:
      "Save a deeply infected or aching tooth comfortably using modern rotary endodontics and gentle local anesthesia.",
    highlights: [
      "Precision rotary cleaning",
      "Virtually painless single-sitting option",
      "Protected with custom ceramic crown",
    ],
  },
  {
    title: "Clear Aligners & Braces",
    category: "Smile Straightening",
    duration: "30 – 45 mins",
    description:
      "Straighten crowded, spaced, or misaligned teeth for teens and adults using invisible aligners or low-friction braces.",
    highlights: [
      "Removable transparent aligners available",
      "Ceramic & metal braces options",
      "Customized step-by-step smile plan",
    ],
  },
  {
    title: "Dentures & Crown/Bridge Work",
    category: "Restorative Prosthetics",
    duration: "30 – 45 mins",
    description:
      "Lightweight, comfortable full or partial dentures and high-strength zirconia bridges tailored for a natural fit.",
    highlights: [
      "Flexible & precision-molded dentures",
      "Metal-free zirconia crowns",
      "Comfortable bite & speech restoration",
    ],
  },
  {
    title: "Tooth-Colored Composite Fillings",
    category: "Cavity Repair",
    duration: "30 mins",
    description:
      "Repair cavities, chipped edges, or worn enamel in a single visit with shade-matched resin that blends invisibly.",
    highlights: [
      "Exact natural tooth shade match",
      "Mercury-free biocompatible bonding",
      "Instant light-cured strength",
    ],
  },
  {
    title: "Ultrasonic Scaling & Air Polishing",
    category: "Preventive Cleaning",
    duration: "30 – 40 mins",
    description:
      "Gentle ultrasonic removal of hardened tartar, plaque, and tea/coffee stains for fresh breath and healthy gums.",
    highlights: [
      "Painless ultrasonic vibration",
      "Removes stubborn surface stains",
      "Recommended every 6 months",
    ],
  },
  {
    title: "Deep Gum Care & Laser Periodontics",
    category: "Bleeding & Swollen Gums",
    duration: "30 – 45 mins",
    description:
      "Targeted deep cleaning below the gumline to stop bleeding gums, reduce sensitivity, and prevent tooth loosening.",
    highlights: [
      "Treats gingivitis & gum pockets",
      "Gentle root planing & disinfection",
      "Protects supporting jawbone",
    ],
  },
  {
    title: "Wisdom Tooth / Gentle Extraction",
    category: "Oral Surgery",
    duration: "30 – 45 mins",
    description:
      "Safe, minimally invasive removal of impacted wisdom teeth or damaged teeth with quick healing protocols.",
    highlights: [
      "Comfort-first local numbing",
      "Atraumatic extraction technique",
      "Clear post-care recovery guidance",
    ],
  },
  {
    title: "Clinical Laser Teeth Whitening",
    category: "Cosmetic Smile Care",
    duration: "45 mins",
    description:
      "Brighten your smile by multiple shades in one safe, enamel-friendly chairside whitening session.",
    highlights: [
      "Visible brightening in 1 session",
      "Desensitizing enamel protection",
      "Ideal before weddings & events",
    ],
  },
];

export default function TreatmentsPage() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedTreatment, setSelectedTreatment] = useState<string | undefined>(
    undefined
  );

  const handleBookTreatment = (treatmentName?: string) => {
    setSelectedTreatment(treatmentName);
    setIsBookingOpen(true);
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800 pb-20">
      {/* Shared Top Navbar */}
      <Navbar onOpenBooking={() => handleBookTreatment(undefined)} />

      {/* Page Header & Back Link */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 space-y-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-teal-900"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        <div className="max-w-3xl space-y-2">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Dental Treatments &{" "}
            <span className="text-teal-600">Tooth Care Guide</span>
          </h1>
          <p className="text-slate-600 text-base sm:text-lg">
            Explore our interactive 3D tooth transformation below or browse all dental treatments available at Dr. Salaskar’s Dental Clinic in Mulund East.
          </p>
        </div>
      </div>

      {/* Interactive 3D Tooth Transformation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <InteractiveToothMap
          onBookTreatment={(treatment) => handleBookTreatment(treatment)}
        />
      </div>

      {/* Full Treatments Directory Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3.5 py-1 rounded-full border border-teal-200">
              <Stethoscope className="w-3.5 h-3.5" />
              Complete Clinical Services
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              All Treatments at Dr. Salaskar’s Dental Clinic
            </h2>
            <p className="text-sm text-slate-600 max-w-2xl">
              Available at both our <strong>Shreeji Avenue</strong> and{" "}
              <strong>Sajjan Wadi</strong> branches in Mulund East. Click any treatment to book your slot directly.
            </p>
          </div>
        </div>

        {/* 3-Column Treatments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ALL_CLINIC_TREATMENTS.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-sm hover:shadow-lg hover:border-teal-300 transition-all flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                {/* Category & Visit Duration */}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-full">
                    {item.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                    <Clock className="w-3.5 h-3.5 text-teal-600" />
                    {item.duration}
                  </span>
                </div>

                {/* Treatment Name & Description */}
                <div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Key Highlights */}
                <ul className="space-y-2 pt-1">
                  {item.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-xs font-medium text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Direct Book Button */}
              <div className="pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => handleBookTreatment(item.title)}
                  className="w-full inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-teal-600 text-white font-bold text-xs sm:text-sm py-3 px-4 rounded-xl transition-colors cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book This Treatment</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Live Appointment Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        defaultTreatment={selectedTreatment}
      />
    </main>
  );
}