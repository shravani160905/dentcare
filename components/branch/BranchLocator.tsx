// components/branch/BranchLocator.tsx
"use client";

import { useState } from "react";
import {
  MapPin,
  Clock,
  Phone,
  Navigation,
  Calendar,
  Building2,
  CheckCircle2,
  Camera,
  X,
  MessageCircle,
} from "lucide-react";

interface BranchPhoto {
  src: string;
  caption: string;
}

interface BranchInfo {
  id: "shreeji" | "sajjan";
  name: string;
  badge: string;
  address: string;
  landmark: string;
  morningHours: string;
  eveningHours: string;
  daysOpen: string;
  phone: string;
  whatsappRaw: string;
  mapEmbedUrl: string;
  directionsUrl: string;
  photos: BranchPhoto[];
  features: string[];
}

const MULUND_BRANCHES: BranchInfo[] = [
  {
    id: "shreeji",
    name: "Shreeji Avenue Branch",
    badge: "Branch 01 • Mahatma Phule Road",
    address:
      "Shop no. 6, Shreeji Avenue-1, Mahatma Phule Road, Mulund (E), Mumbai 400081",
    landmark: "Mahatma Phule Road, Mulund East",
    morningHours: "10:00 AM – 01:00 PM",
    eveningHours: "06:00 PM – 09:00 PM",
    daysOpen: "Monday – Saturday (Sunday by Appointment)",
    phone: "+91 70210 36478",
    whatsappRaw: "917021036478",
    mapEmbedUrl:
      "https://www.google.com/maps?q=Shreeji+Avenue,+Mahatma+Phule+Road,+Mulund+East,+Mumbai+400081&output=embed",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Shop+no+6+Shreeji+Avenue+1+Mahatma+Phule+Road+Mulund+East+Mumbai+400081",
    photos: [
      {
        src: "/images/b2ex1.jpeg",
        caption: "Dr. Salaskar’s Dental Clinic — Shreeji Avenue Entrance",
      },
      {
        src: "/images/b2ex.jpeg",
        caption: "Illuminated Dental Clinic Signage",
      },
      {
        src: "/images/b2in1.jpeg",
        caption: "Modern Treatment Chair & Clinical Care",
      },
      {
        src: "/images/b2in2.jpeg",
        caption: "Digital Diagnostic & Imaging Equipment",
      },
      {
        src: "/images/b2in3.jpeg",
        caption: "Sterilized Dental Operatory Suite",
      },
      {
        src: "/images/b2in4.jpeg",
        caption: "Patient Consultation & Care Area",
      },
      {
        src: "/images/b2in5.jpeg",
        caption: "Comprehensive Clinical Setup",
      },
    ],
    features: [
      "Digital X-Ray & Painless RCT Suite",
      "Ground-Floor Senior Citizen Friendly Access",
      "Strict Class-B Autoclave Sterilization",
    ],
  },
  {
    id: "sajjan",
    name: "Sajjan Wadi Branch",
    badge: "Branch 02 • Next to ITI Gate",
    address:
      "Shop no. 1, Shopper's Paradise Co-op. Premises Society, Chaphekar Bandhu Marg, Next to ITI Gate, Mulund (E), Mumbai 400081",
    landmark: "Next to ITI Gate, Chaphekar Bandhu Marg",
    morningHours: "10:00 AM – 01:00 PM",
    eveningHours: "06:00 PM – 09:00 PM",
    daysOpen: "Monday – Saturday (Sunday by Appointment)",
    phone: "+91 93728 91600",
    whatsappRaw: "919372891600",
    mapEmbedUrl:
      "https://www.google.com/maps?q=Shoppers+Paradise+Chaphekar+Bandhu+Marg+Next+to+ITI+Gate+Mulund+East+Mumbai+400081&output=embed",
    directionsUrl:
      "https://maps.app.goo.gl/jqim4cgzUR6WbpTu5",
    photos: [
      {
        src: "/images/b1exterior2.jpeg",
        caption: "Dr. Salaskar’s Dental Clinic — Sajjan Wadi Storefront",
      },
      {
        src: "/images/b1exterior.jpeg",
        caption: "Dental Services & Care Display",
      },
      {
        src: "/images/b1interior.jpeg",
        caption: "Sajjan Wadi Dental Chair & Treatment Room",
      },
      {
        src: "/images/b1interior1.jpeg",
        caption: "Doctor Consultation Desk & Waiting Area",
      },
    ],
    features: [
      "Complete Family & Pediatric Dentistry",
      "Implants, Aligners & Smile Design",
      "Easy Street Parking Nearby",
    ],
  },
];

interface BranchLocatorProps {
  onBookBranch?: (branchName: string) => void;
}

export default function BranchLocator({ onBookBranch }: BranchLocatorProps) {
  const [activeTab, setActiveTab] = useState<"shreeji" | "sajjan">("shreeji");
  const [lightboxPhoto, setLightboxPhoto] = useState<BranchPhoto | null>(null);

  const activeBranch =
    MULUND_BRANCHES.find((b) => b.id === activeTab) || MULUND_BRANCHES[0];

  return (
    <section className="py-10 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3.5 py-1.5 rounded-full border border-teal-200">
            <Building2 className="w-3.5 h-3.5" />
            Two Convenient Mulund East Locations
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Our Clinic <span className="text-teal-600">Branches &amp; Timings</span>
          </h1>
          <p className="text-slate-600 text-base sm:text-lg">
            Visit Dr. Salaskar’s Dental Clinic at either of our Mulund East centers for personalized, stress-free dental care.
          </p>
        </div>

        {/* Interactive Branch Switcher Tabs */}
        <div className="flex flex-col sm:flex-row justify-center gap-3 max-w-xl mx-auto">
          {MULUND_BRANCHES.map((branch) => {
            const isSelected = activeTab === branch.id;
            return (
              <button
                key={branch.id}
                type="button"
                onClick={() => setActiveTab(branch.id)}
                className={`flex-1 py-3.5 px-5 rounded-2xl font-bold text-sm transition-all cursor-pointer border flex items-center justify-center gap-2 ${
                  isSelected
                    ? "bg-teal-600 text-white border-teal-600 shadow-lg shadow-teal-600/20"
                    : "bg-white text-slate-700 border-slate-200 hover:border-teal-300 hover:bg-teal-50/40"
                }`}
              >
                <MapPin className="w-4 h-4 shrink-0" />
                <span>{branch.name}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Branch Details + Photo Gallery + Map */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Column: Address, Timings & Booking CTA */}
          <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div className="space-y-2">
                <span className="inline-block text-xs font-bold text-teal-700 bg-teal-50 px-3 py-1 rounded-full">
                  {activeBranch.badge}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  {activeBranch.name}
                </h2>
              </div>

              {/* Address Block */}
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <MapPin className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-slate-900 leading-relaxed">
                    {activeBranch.address}
                  </p>
                  <p className="text-xs text-teal-700 font-medium mt-1">
                    Landmark: {activeBranch.landmark}
                  </p>
                </div>
              </div>

              {/* Direct Branch Phone Pill */}
              <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-teal-600 shrink-0" />
                  <a
                    href={`tel:${activeBranch.phone.replace(/\s+/g, "")}`}
                    className="text-sm font-extrabold text-slate-900 hover:text-teal-700"
                  >
                    {activeBranch.phone}
                  </a>
                </div>
                <a
                  href={`https://wa.me/${activeBranch.whatsappRaw}?text=${encodeURIComponent(
                    `Hello Dr. Salaskar's Dental Clinic (${activeBranch.name}), I would like to book an appointment.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 px-3 py-1.5 rounded-xl transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>

              {/* OPD Timings Card */}
              <div className="p-4 rounded-2xl bg-teal-50/60 border border-teal-100 space-y-2.5">
                <div className="flex items-center gap-2 text-teal-900 font-bold text-sm">
                  <Clock className="w-4 h-4 text-teal-600" />
                  <span>OPD Consultation Timings</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                  <div className="bg-white p-2.5 rounded-xl border border-teal-100/80">
                    <span className="text-slate-500 block text-[11px] font-semibold uppercase">
                      Morning Session
                    </span>
                    <span className="font-bold text-slate-900">
                      {activeBranch.morningHours}
                    </span>
                  </div>
                  <div className="bg-white p-2.5 rounded-xl border border-teal-100/80">
                    <span className="text-slate-500 block text-[11px] font-semibold uppercase">
                      Evening Session
                    </span>
                    <span className="font-bold text-slate-900">
                      {activeBranch.eveningHours}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-slate-600 font-medium">
                  {activeBranch.daysOpen}
                </p>
              </div>

              {/* Branch Highlights */}
              <ul className="space-y-2">
                {activeBranch.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-center gap-2 text-xs sm:text-sm text-slate-700 font-medium"
                  >
                    <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => onBookBranch?.(activeBranch.name)}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm py-3.5 px-5 rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Book at This Branch</span>
              </button>

              <a
                href={activeBranch.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm py-3.5 px-5 rounded-xl transition-colors"
              >
                <Navigation className="w-4 h-4 text-teal-400" />
                <span>Directions</span>
              </a>

              <a
                href={`tel:${activeBranch.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm py-3.5 px-4 rounded-xl transition-colors"
              >
                <Phone className="w-4 h-4 text-teal-600" />
                <span>Call</span>
              </a>
            </div>
          </div>

          {/* Right Column: Clinic Photo Gallery + Google Map */}
          <div className="lg:col-span-7 bg-slate-100 border-t lg:border-t-0 lg:border-l border-slate-200 flex flex-col">
            {/* Clinic Photo Showcase */}
            <div className="p-4 sm:p-6 bg-white border-b border-slate-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-700">
                  <Camera className="w-3.5 h-3.5" />
                  Clinic Photos — {activeBranch.name} ({activeBranch.photos.length})
                </span>
                <span className="text-[11px] text-slate-400">
                  Click any photo to enlarge
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {activeBranch.photos.map((photo) => (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => setLightboxPhoto(photo)}
                    className="group relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 aspect-[4/3] text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-teal-500"
                  >
                    <img
                      src={photo.src}
                      alt={photo.caption}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent p-2.5">
                      <p className="text-[11px] font-semibold text-white leading-snug line-clamp-2">
                        {photo.caption}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Interactive Google Map */}
            <div className="relative flex-1 min-h-[260px]">
              <iframe
                key={activeBranch.id}
                title={`Map of ${activeBranch.name}`}
                src={activeBranch.mapEmbedUrl}
                className="w-full h-full min-h-[260px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Full-Screen Photo Lightbox Modal */}
      {lightboxPhoto && (
        <div
          onClick={() => setLightboxPhoto(null)}
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-700"
          >
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-950/70 hover:bg-slate-950 text-white cursor-pointer"
              aria-label="Close image preview"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={lightboxPhoto.src}
              alt={lightboxPhoto.caption}
              className="w-full max-h-[75vh] object-contain bg-slate-950"
            />
            <div className="p-4 text-center text-sm font-semibold text-white bg-slate-900">
              {lightboxPhoto.caption}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}