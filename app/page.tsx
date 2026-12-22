// app/page.tsx
"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/home/HeroSection";
import BookingModal from "@/components/booking/BookingModal";
import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";

export default function Home() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      {/* Top Navbar Header */}
      <Navbar onOpenBooking={() => setIsBookingOpen(true)} />

      {/* Hero Banner Section */}
      <HeroSection onOpenBooking={() => setIsBookingOpen(true)} />

      {/* Interactive Treatments Callout Banner */}
      <section className="py-12 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-r from-teal-900 to-slate-900 p-8 sm:p-10 text-white flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="space-y-2 text-center lg:text-left max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-300 bg-teal-500/20 px-3 py-1 rounded-full">
                <Sparkles className="w-3.5 h-3.5" />
                Interactive Dental Guide
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                Having Tooth Pain or Sensitivity?
              </h2>
              <p className="text-sm sm:text-base text-slate-300">
                Use our interactive 3D tooth guide to pinpoint your issue, understand the treatment in plain words, and book your visit at Shreeji Avenue or Sajjan Wadi.
              </p>
            </div>
            <Link
              href="/treatments"
              className="shrink-0 inline-flex items-center gap-2 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm sm:text-base px-7 py-4 rounded-xl shadow-lg transition-all transform hover:-translate-y-0.5"
            >
              <span>Explore Treatments &amp; 3D Tooth</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Live Appointment Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />
    </main>
  );
}