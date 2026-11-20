// components/about/DoctorProfile.tsx
"use client";

import {
  Award,
  Calendar,
  CheckCircle2,
  GraduationCap,
  HeartHandshake,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UserRound,
} from "lucide-react";

interface DoctorProfileProps {
  onBookWithDoctor: (doctorContext?: string) => void;
}

const specialties = [
  "Dental Implants & Full-Mouth Rehabilitation",
  "Orthodontics (Braces & Clear Aligners)",
  "Custom Dentures & Crown/Bridge Work",
  "Single-Visit Painless Root Canal (RCT)",
  "Gentle Wisdom Tooth & Surgical Extractions",
  "Preventive Family & Pediatric Dentistry",
];

const patientValues = [
  {
    icon: HeartHandshake,
    title: "Patient-First, Anxiety-Free Care",
    description:
      "Every procedure is explained step-by-step before starting so patients of all ages feel calm, informed, and in control.",
  },
  {
    icon: ShieldCheck,
    title: "Hospital-Grade Sterilization",
    description:
      "Strict 4-step autoclave sterilization and sealed single-use instruments at both our Shreeji Avenue and Sajjan Wadi clinics.",
  },
  {
    icon: Stethoscope,
    title: "Modern Precision Dentistry",
    description:
      "Equipped with digital X-rays, rotary endodontics, and ultrasonic scalers for faster healing and minimal chair time.",
  },
];

export default function DoctorProfile({ onBookWithDoctor }: DoctorProfileProps) {
  return (
    <section className="py-10 lg:py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        
        {/* Main Doctor Hero Card */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* LEFT COLUMN: Dedicated Doctor Photo Frame (Ready for your photo!) */}
            <div className="lg:col-span-5 bg-gradient-to-br from-teal-900 via-teal-800 to-slate-900 p-8 sm:p-10 text-white flex flex-col justify-between items-center text-center relative overflow-hidden">
              <div className="absolute -top-16 -right-16 w-64 h-64 bg-teal-400/15 rounded-full blur-3xl pointer-events-none" />

              {/* Photo Placeholder Box — Easy to swap with <img src="/doctor.jpg" /> later */}
              <div className="w-full max-w-[300px] aspect-[4/5] rounded-3xl bg-white/10 border-2 border-dashed border-teal-300/60 flex flex-col items-center justify-center p-6 backdrop-blur-sm shadow-inner relative z-10">
                <div className="w-20 h-20 rounded-full bg-teal-500/20 border border-teal-300/40 flex items-center justify-center mb-4">
                  <UserRound className="w-10 h-10 text-teal-200" />
                </div>
                <span className="text-sm font-bold text-white">
                  Dr. Ramika Salaskar Kushwaha
                </span>
                <span className="text-xs text-teal-200 mt-1">
                  Doctor Portrait Space
                </span>
                <span className="mt-3 text-[11px] text-teal-100/80 bg-slate-950/40 px-3 py-1 rounded-full">
                  Photo will be added here
                </span>
              </div>

              {/* Quick Contact & Instagram Pill Below Photo */}
              <div className="w-full max-w-[300px] mt-6 pt-5 border-t border-white/15 space-y-3 relative z-10">
                <a
                  href="tel:+919372891600"
                  className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-xs sm:text-sm font-semibold text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-teal-300" />
                  <span>+91 93728 91600</span>
                </a>

                <a
                  href="https://www.instagram.com/dr.salaskarsdentalclinic/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-teal-500/20 hover:bg-teal-500/30 border border-teal-400/30 text-xs font-semibold text-teal-200 transition-colors"
                >
                  <svg
                    className="w-4 h-4 text-teal-300 shrink-0"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  <span>@dr.salaskarsdentalclinic</span>
                </a>
              </div>
            </div>

            {/* RIGHT COLUMN: Doctor Bio, Qualifications & Specialties */}
            <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between space-y-8">
              <div className="space-y-5">
                {/* Role Badge */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3.5 py-1 rounded-full border border-teal-200">
                    <Sparkles className="w-3.5 h-3.5" />
                    Lead Dental Surgeon & Founder
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
                    <MapPin className="w-3.5 h-3.5 text-teal-600" />
                    Mulund East, Mumbai
                  </span>
                </div>

                {/* Doctor Name & Title */}
                <div>
                  <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                    Dr. Ramika Salaskar Kushwaha
                  </h1>
                  <p className="text-base sm:text-lg font-semibold text-teal-700 mt-1 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 shrink-0" />
                    <span>General Dentist | Implants, Braces & Denture Specialist</span>
                  </p>
                </div>

                {/* Biography */}
                <div className="space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  <p>
                    Founder of <strong>Dr. Salaskar’s Dental Clinic</strong>, Dr. Ramika Salaskar Kushwaha is dedicated to delivering gentle, ethical, and high-precision dental care to families across <strong>Mulund East</strong>.
                  </p>
                  <p>
                    Practicing across two convenient neighborhood clinics—<strong>Shreeji Avenue</strong> and <strong>Sajjan Wadi</strong>—she combines modern dental technology with a warm, reassuring chairside manner so even anxious patients feel right at home.
                  </p>
                </div>

                {/* Clinical Areas of Expertise */}
                <div className="pt-2">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-teal-600" />
                    Areas of Clinical Expertise
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {specialties.map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-800 bg-slate-50 px-3.5 py-2.5 rounded-xl border border-slate-100"
                      >
                        <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom CTA Bar */}
              <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left">
                  <span className="text-xs text-slate-500 block">
                    Consulting at Both Mulund East Clinics
                  </span>
                  <span className="text-sm font-bold text-slate-900">
                    Shreeji Avenue & Sajjan Wadi
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onBookWithDoctor("Consultation with Dr. Ramika Salaskar Kushwaha")
                  }
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm sm:text-base px-7 py-3.5 rounded-xl shadow-lg hover:shadow-teal-500/25 transition-all transform hover:-translate-y-0.5 cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Consultation</span>
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* 3 Core Clinic Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {patientValues.map((val, idx) => {
            const IconComponent = val.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-sm space-y-3"
              >
                <div className="w-11 h-11 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center border border-teal-100">
                  <IconComponent className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">{val.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {val.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}