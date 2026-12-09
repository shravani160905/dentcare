// components/home/HeroSection.tsx
"use client";

import { Calendar, ShieldCheck, Star, MapPin, Award, HeartHandshake } from "lucide-react";

interface HeroSectionProps {
  onOpenBooking: () => void;
}

export default function HeroSection({ onOpenBooking }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-teal-50/60 via-white to-white py-12 lg:py-20">
      {/* Background Decorative Circles */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-teal-100/40 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-blue-100/30 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headlines & Call to Action */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Location Badge */}
            <div className="inline-flex items-center gap-2 bg-teal-100/80 border border-teal-200 text-teal-800 text-xs sm:text-sm font-semibold px-4 py-1.5 rounded-full shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-teal-600 animate-pulse"></span>
              <span>Advanced Family Dentistry in Mulund East</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Gentle, World-Class <br className="hidden sm:inline" />
              <span className="text-teal-600 underline decoration-teal-300 decoration-wavy underline-offset-8">
                Dental Care
              </span>{" "}
              in Mulund East
            </h1>

            {/* Sub-headline */}
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Experience painless root canals, modern clear aligners, and dental implants at <strong>Salaskar Dental Clinic</strong>. Serving families across <strong>Shreeji Avenue & Sajjan Wadi</strong> branches with state-of-the-art equipment.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onOpenBooking}
                className="w-full sm:w-auto flex items-center justify-center gap-3 bg-teal-600 hover:bg-teal-700 text-white font-bold text-base px-8 py-4 rounded-xl shadow-lg hover:shadow-teal-500/25 transition-all transform hover:-translate-y-0.5"
              >
                <Calendar className="w-5 h-5" />
                <span>Book Appointment</span>
              </button>

              <a
                href="#branches"
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-base px-6 py-4 rounded-xl border border-slate-200 shadow-sm transition-colors"
              >
                <MapPin className="w-5 h-5 text-teal-600" />
                <span>View Branch Locations</span>
              </a>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200/60 text-slate-600">
              <div className="flex flex-col items-center lg:items-start">
                <div className="flex items-center gap-1 text-teal-600 font-bold text-lg sm:text-2xl">
                  <span>15+</span>
                </div>
                <span className="text-xs sm:text-sm font-medium text-slate-500">Years Experience</span>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <div className="flex items-center gap-1 text-teal-600 font-bold text-lg sm:text-2xl">
                  <span>10,000+</span>
                </div>
                <span className="text-xs sm:text-sm font-medium text-slate-500">Happy Patients</span>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <div className="flex items-center gap-1 text-amber-500 font-bold text-lg sm:text-2xl">
                  <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                  <span>4.9/5</span>
                </div>
                <span className="text-xs sm:text-sm font-medium text-slate-500">Google Rating</span>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Highlight Card */}
          <div className="lg:col-span-5 relative">
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-100 space-y-6 relative z-10">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <h3 className="text-lg font-bold text-slate-900">Why Mulund East Trusts Us</h3>
                <span className="text-xs font-semibold bg-teal-50 text-teal-700 px-3 py-1 rounded-full border border-teal-100">
                  2 Locations
                </span>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-4 p-3.5 rounded-2xl bg-slate-50 hover:bg-teal-50/50 transition-colors">
                  <div className="p-2.5 rounded-xl bg-teal-100 text-teal-700">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Strict 100% Sterilization</h4>
                    <p className="text-xs text-slate-500">Hospital-grade autoclaving and disposable safety tools for every patient.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-3.5 rounded-2xl bg-slate-50 hover:bg-teal-50/50 transition-colors">
                  <div className="p-2.5 rounded-xl bg-blue-100 text-blue-700">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Painless Modern Dentistry</h4>
                    <p className="text-xs text-slate-500">Advanced rotary root canals and digital smile design technology.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-3.5 rounded-2xl bg-slate-50 hover:bg-teal-50/50 transition-colors">
                  <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-700">
                    <HeartHandshake className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Transparent Pricing</h4>
                    <p className="text-xs text-slate-500">No unexpected fees. Complete explanation before treatment starts.</p>
                  </div>
                </div>
              </div>

              {/* Branch Selection Snippet */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-teal-900 to-slate-900 text-white space-y-2">
                <div className="text-xs font-semibold text-teal-300 uppercase tracking-wider">Convenient OPD Timings</div>
                <div className="text-xs space-y-1 text-slate-200">
                  <div>• <strong>Shreeji Ave:</strong> 10:00 AM–1:00 PM | 6:00 PM–9:00 PM</div>
                  <div>• <strong>Sajjan Wadi:</strong> 10:00 AM–1:00 PM | 6:00 PM–9:00 PM</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}