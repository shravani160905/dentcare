// app/about/page.tsx
"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import AboutUs from "@/components/about/AboutUs";
import BookingModal from "@/components/booking/BookingModal";
import { BranchName } from "@/lib/appointmentsStore";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function AboutUsPage() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedBranch, setSelectedBranch] =
    useState<BranchName>("Shreeji Avenue");

  const handleOpenBooking = (branch?: BranchName) => {
    if (branch) setSelectedBranch(branch);
    setIsBookingOpen(true);
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      {/* Shared Top Navbar */}
      <Navbar onOpenBooking={() => handleOpenBooking("Shreeji Avenue")} />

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

      {/* Unified About Us Section (Clinic, Doctor & Contact Us) */}
      <AboutUs onOpenBooking={handleOpenBooking} />

      {/* Live Appointment Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        defaultBranch={selectedBranch}
      />
    </main>
  );
}