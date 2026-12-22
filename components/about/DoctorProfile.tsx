// components/about/AboutUs.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Building2,
  Stethoscope,
  PhoneCall,
  MapPin,
  Clock,
  ShieldCheck,
  Sparkles,
  Award,
  HeartHandshake,
  CheckCircle2,
  ExternalLink,
  Calendar,
  MessageCircle,
  GraduationCap,
  Mail,
  BadgeCheck,
  Phone,
} from "lucide-react";
import { BranchName } from "@/lib/appointmentsStore";

interface AboutUsProps {
  onOpenBooking?: (branch?: BranchName, treatment?: string) => void;
}

type CategoryTab = "all" | "clinic" | "doctor" | "contact";

const CLINIC_PILLARS = [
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

const SPECIALTIES = [
  "Dental Implants & Full-Mouth Rehabilitation",
  "Orthodontics (Braces & Clear Aligners)",
  "Custom Dentures & Crown/Bridge Work",
  "Single-Visit Painless Root Canal (RCT)",
  "Gentle Wisdom Tooth & Surgical Extractions",
  "Preventive Family & Pediatric Dentistry",
];

const BRANCH_DETAILS: {
  name: BranchName;
  badge: string;
  address: string;
  landmark: string;
  phoneDisplay: string;
  phoneRaw: string;
  timingsMorning: string;
  timingsEvening: string;
  mapQuery: string;
}[] = [
  {
    name: "Shreeji Avenue",
    badge: "Branch 1 • Mahatma Phule Road",
    address:
      "Shop no. 6, Shreeji Avenue-1, Mahatma Phule Road, Mulund (E), Mumbai 400081",
    landmark: "Mahatma Phule Road, Mulund East",
    phoneDisplay: "+91 70210 36478",
    phoneRaw: "+917021036478",
    timingsMorning: "10:00 am to 01:00 pm",
    timingsEvening: "06:00 pm to 09:00 pm",
    mapQuery:
      "https://www.google.com/maps/search/?api=1&query=Shop+no+6+Shreeji+Avenue+1+Mahatma+Phule+Road+Mulund+East+Mumbai+400081",
  },
  {
    name: "Sajjan Wadi",
    badge: "Branch 2 • Next to ITI Gate",
    address:
      "Shop no. 1, Shopper's Paradise Co-op. Premises Society, Chaphekar Bandhu Marg, Next to ITI Gate, Mulund (E), Mumbai 400081",
    landmark: "Chaphekar Bandhu Marg, Next to ITI Gate",
    phoneDisplay: "+91 93728 91600",
    phoneRaw: "+919372891600",
    timingsMorning: "10:00 am to 01:00 pm",
    timingsEvening: "06:00 pm to 09:00 pm",
    mapQuery:
      "https://www.google.com/maps/search/?api=1&query=Shoppers+Paradise+Chaphekar+Bandhu+Marg+Next+to+ITI+Gate+Mulund+East+Mumbai+400081",
  },
];

export default function AboutUs({ onOpenBooking }: AboutUsProps) {
  const [activeTab, setActiveTab] = useState<CategoryTab>("all");
  const [logoFailed, setLogoFailed] = useState(false);

  const showClinic = activeTab === "all" || activeTab === "clinic";
  const showDoctor = activeTab === "all" || activeTab === "doctor";
  const showContact = activeTab === "all" || activeTab === "contact";

  return (
    <section
      id="about-us"
      className="py-12 lg:py-20 bg-gradient-to-b from-slate-50 via-white to-slate-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* ===================================================== */}
        {/* MAIN SECTION HEADER & 3-CATEGORY FILTER BAR           */}
        {/* ===================================================== */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="flex flex-col items-center justify-center gap-3">
            {!logoFailed && (
              <div className="w-20 h-20 rounded-2xl bg-white border border-teal-100 shadow-sm p-2 flex items-center justify-center">
                <img
                  src="/images/clinic-logo.png"
                  alt="Dr. Salaskar's Dental Clinic Logo"
                  onError={() => setLogoFailed(true)}
                  className="w-full h-full object-contain"
                />
              </div>
            )}

            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 border border-teal-200/80 px-3.5 py-1.5 rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
              Trusted Family Dentistry in Mulund (E), Mumbai
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            About Dr. Salaskar’s Dental Clinic
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Delivering gentle, ethical, and high-precision dental care across
            our two centers in Mulund East — led by{" "}
            <strong className="text-slate-900">
              Dr. Ramika R. Kushwaha (Salaskar)
            </strong>
            .
          </p>

          {/* 3-Category Switcher Pills */}
          <div className="pt-3 flex flex-wrap items-center justify-center gap-2">
            {[
              { id: "all", label: "All Sections", icon: Sparkles },
              { id: "clinic", label: "1. About the Clinic", icon: Building2 },
              { id: "doctor", label: "2. About the Doctor", icon: Stethoscope },
              { id: "contact", label: "3. Contact Us", icon: PhoneCall },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as CategoryTab)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    isActive
                      ? "bg-teal-600 text-white shadow-md"
                      : "bg-white text-slate-700 border border-slate-200 hover:border-teal-400 hover:text-teal-700"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ===================================================== */}
        {/* CATEGORY 1: ABOUT THE CLINIC                          */}
        {/* ===================================================== */}
        {showClinic && (
          <div
            id="about-clinic"
            className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 sm:p-10 space-y-8"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-slate-100 pb-8">
              <div className="space-y-3 max-w-2xl">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-lg">
                  <Building2 className="w-3.5 h-3.5" />
                  Category 01 • About the Clinic
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  Two Neighborhood Clinics in Mulund East
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  <strong className="text-slate-900">
                    Dr. Salaskar’s Dental Clinic
                  </strong>{" "}
                  serves families across Mulund (E), Mumbai 400081 from two
                  conveniently located clinics at{" "}
                  <strong className="text-teal-700">
                    Shreeji Avenue-1 (Mahatma Phule Road)
                  </strong>{" "}
                  and{" "}
                  <strong className="text-teal-700">
                    Shopper’s Paradise, Chaphekar Bandhu Marg (Next to ITI Gate)
                  </strong>
                  . Both centers combine modern dental equipment with strict
                  sterilization standards and transparent pricing.
                </p>
              </div>

              {/* Clinic Quick Stats */}
              <div className="grid grid-cols-3 gap-3 sm:gap-4 shrink-0">
                <div className="bg-teal-50/80 border border-teal-100 rounded-2xl p-4 text-center">
                  <span className="text-2xl sm:text-3xl font-extrabold text-teal-700 block">
                    2
                  </span>
                  <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wide">
                    Mulund (E) Clinics
                  </span>
                </div>
                <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 text-center">
                  <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 block">
                    100%
                  </span>
                  <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wide">
                    Autoclave Safe
                  </span>
                </div>
                <div className="bg-teal-50/80 border border-teal-100 rounded-2xl p-4 text-center">
                  <span className="text-2xl sm:text-3xl font-extrabold text-teal-700 block">
                    6 Days
                  </span>
                  <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wide">
                    + Sun by Appt
                  </span>
                </div>
              </div>
            </div>

            {/* 3 Core Clinic Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CLINIC_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl bg-slate-50/80 border border-slate-200/70 p-6 space-y-3 hover:border-teal-300 transition-colors"
                  >
                    <div className="w-11 h-11 rounded-xl bg-teal-600 text-white flex items-center justify-center shadow-xs">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ===================================================== */}
        {/* CATEGORY 2: ABOUT THE DOCTOR (Full DoctorProfile)     */}
        {/* ===================================================== */}
        {showDoctor && (
          <div
            id="about-doctor"
            className="bg-white rounded-3xl border border-slate-200/80 shadow-xl overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* LEFT COLUMN: Doctor Portrait Photo + Direct Links */}
              <div className="lg:col-span-5 bg-gradient-to-br from-teal-900 via-teal-800 to-slate-900 p-8 sm:p-10 text-white flex flex-col justify-between items-center text-center relative overflow-hidden">
                <div className="absolute -top-16 -right-16 w-64 h-64 bg-teal-400/15 rounded-full blur-3xl pointer-events-none" />

                {/* Real Doctor Portrait */}
                <div className="relative w-full flex-1 min-h-[420px] rounded-3xl overflow-hidden border-2 border-teal-300/40 shadow-2xl z-10">
                  <Image
                    src="/images/dr-ramika.jpg"
                    alt="Dr. Ramika R. Kushwaha (Salaskar) - Lead Dental Surgeon"
                    fill
                    className="object-cover object-top"
                    priority
                  />
                </div>

                {/* Quick Contact & Instagram Pill Below Photo */}
                <div className="w-full max-w-[300px] mt-6 pt-5 border-t border-white/15 space-y-2.5 relative z-10">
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

              {/* RIGHT COLUMN: Doctor Bio, Registration & Clinical Specialties */}
              <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between space-y-8">
                <div className="space-y-5">
                  {/* Category & Role Badges */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3.5 py-1 rounded-full border border-teal-200">
                      <Stethoscope className="w-3.5 h-3.5" />
                      Category 02 • Lead Dental Surgeon &amp; Founder
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 bg-slate-100 px-3 py-1 rounded-full">
                      <BadgeCheck className="w-3.5 h-3.5 text-teal-600" />
                      Reg No: A-37189
                    </span>
                  </div>

                  {/* Doctor Name & Qualifications */}
                  <div>
                    <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                      Dr. Ramika R. Kushwaha (Salaskar)
                    </h2>
                    <p className="text-sm sm:text-base font-semibold text-teal-700 mt-1.5 flex items-center gap-2">
                      <GraduationCap className="w-5 h-5 shrink-0" />
                      <span>
                        Dental Surgeon (BDS) | Implants, Braces &amp; Denture
                        Specialist
                      </span>
                    </p>
                  </div>

                  {/* Biography */}
                  <div className="space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                    <p>
                      Founder of{" "}
                      <strong>Dr. Salaskar’s Dental Clinic</strong>, Dr. Ramika
                      R. Kushwaha (Salaskar) is dedicated to delivering gentle,
                      ethical, and high-precision dental care to families across{" "}
                      <strong>Mulund East</strong>.
                    </p>
                    <p>
                      Practicing across two convenient neighborhood clinics—
                      <strong>Shreeji Avenue</strong> and{" "}
                      <strong>Sajjan Wadi</strong>—she combines modern dental
                      technology with a warm, reassuring chairside manner so
                      even anxious patients feel right at home.
                    </p>
                  </div>

                  {/* Areas of Clinical Expertise */}
                  <div className="pt-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-1.5">
                      <Award className="w-4 h-4 text-teal-600" />
                      Areas of Clinical Expertise
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {SPECIALTIES.map((item) => (
                        <div
                          key={item}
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
                      Shreeji Avenue &amp; Sajjan Wadi
                    </span>
                  </div>

                  {onOpenBooking && (
                    <button
                      type="button"
                      onClick={() => onOpenBooking("Shreeji Avenue")}
                      className="w-full sm:w-auto flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm px-7 py-3.5 rounded-xl shadow-lg hover:shadow-teal-500/25 transition-all transform hover:-translate-y-0.5 cursor-pointer"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>Book Consultation</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ===================================================== */}
        {/* CATEGORY 3: CONTACT US & BOTH MULUND (E) LOCATIONS    */}
        {/* ===================================================== */}
        {showContact && (
          <div
            id="contact-us"
            className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 sm:p-10 space-y-8"
          >
            {/* Contact Header + Email & OPD Timings Strip */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-slate-100 pb-6">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-lg">
                  <PhoneCall className="w-3.5 h-3.5" />
                  Category 03 • Contact Us
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  Clinic Locations, Timings &amp; Direct Contact
                </h2>
                <div className="flex flex-wrap items-center gap-3 pt-1 text-xs sm:text-sm">
                  <a
                    href="mailto:drsalaskardentalclinic@gmail.com"
                    className="inline-flex items-center gap-1.5 font-bold text-teal-700 hover:underline"
                  >
                    <Mail className="w-4 h-4" />
                    <span>drsalaskardentalclinic@gmail.com</span>
                  </a>
                </div>
              </div>

              {/* Official OPD Schedule Card */}
              <div className="bg-teal-50/90 border border-teal-200/80 rounded-2xl p-4 sm:px-5 space-y-1 text-xs sm:text-sm shrink-0">
                <div className="flex items-center gap-2 font-extrabold text-slate-900">
                  <Clock className="w-4 h-4 text-teal-600" />
                  <span>Monday to Saturday OPD Hours</span>
                </div>
                <p className="text-slate-700 font-semibold pl-6">
                  Morning: 10:00 am to 01:00 pm
                </p>
                <p className="text-slate-700 font-semibold pl-6">
                  Evening: 06:00 pm to 09:00 pm
                </p>
                <p className="text-amber-800 font-bold pl-6 text-xs pt-0.5">
                  (Sunday by Appointment)
                </p>
              </div>
            </div>

            {/* Two Branch Contact Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {BRANCH_DETAILS.map((branch) => (
                <div
                  key={branch.name}
                  className="rounded-3xl border border-slate-200 bg-slate-50/60 p-6 sm:p-7 flex flex-col justify-between space-y-6 hover:border-teal-400 transition-colors"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-teal-700 bg-teal-50 border border-teal-200 px-3 py-1 rounded-full">
                        {branch.badge}
                      </span>
                      <a
                        href={branch.mapQuery}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-teal-700"
                      >
                        <span>Google Maps</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                      {branch.name} Clinic
                    </h3>

                    <div className="space-y-3 text-xs sm:text-sm text-slate-700">
                      <div className="flex items-start gap-3">
                        <MapPin className="w-4 h-4 text-teal-600 shrink-0 mt-1" />
                        <div>
                          <p className="font-semibold text-slate-900 leading-relaxed">
                            {branch.address}
                          </p>
                          <p className="text-xs text-slate-500 mt-0.5">
                            {branch.landmark}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Clock className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                        <div className="font-medium">
                          <p>
                            Mon – Sat: {branch.timingsMorning} &amp;{" "}
                            {branch.timingsEvening}
                          </p>
                          <p className="text-xs text-slate-500">
                            Sunday by Appointment
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <PhoneCall className="w-4 h-4 text-teal-600 shrink-0" />
                        <a
                          href={`tel:${branch.phoneRaw}`} className="font-extrabold text-teal-700 hover:underline text-base" > {branch.phoneDisplay} </a> </div> </div> </div>  {/* Action Buttons */} <div className="pt-4 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-3 gap-2.5"> <a href={`tel:${branch.phoneRaw}`}
                      className="inline-flex items-center justify-center gap-1.5 bg-white hover:bg-slate-100 text-slate-800 font-bold text-xs py-2.5 px-3 rounded-xl border border-slate-200 transition-colors"
                    >
                      <PhoneCall className="w-3.5 h-3.5 text-sky-600" />
                      <span>Call Now</span>
                    </a>

                    <a
                      href={`https://wa.me/${branch.phoneRaw.replace("+", "")}?text=${encodeURIComponent(
                        `Hello Dr. Salaskar's Dental Clinic (${branch.name}), I would like to book an appointment.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white font-bold text-xs py-2.5 px-3 rounded-xl border border-emerald-200 transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>

                    {onOpenBooking && (
                      <button
                        type="button"
                        onClick={() => onOpenBooking(branch.name)}
                        className="inline-flex items-center justify-center gap-1.5 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs py-2.5 px-3 rounded-xl shadow-xs transition-colors cursor-pointer"
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Book Slot</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}