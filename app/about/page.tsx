// app/about/page.tsx
"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import DoctorProfile from "@/components/about/DoctorProfile";
import BookingModal from "@/components/booking/BookingModal";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function AboutDoctorPage() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      {/* Shared Top Navbar */}
      <Navbar onOpenBooking={() => setIsBookingOpen(true)} />

      {/* Back to Home Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-teal-900"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </div>

      {/* Doctor Profile Section */}
      <DoctorProfile onBookWithDoctor={() => setIsBookingOpen(true)} />

      {/* Live Appointment Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />
    </main>
  );
}