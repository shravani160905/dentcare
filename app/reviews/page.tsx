// app/reviews/page.tsx
"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import FeedbackAndQRSection from "@/components/feedback/FeedbackAndQRSection";
import BookingModal from "@/components/booking/BookingModal";

export default function ReviewsPage() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      {/* Top Navigation Bar */}
      <Navbar onOpenBooking={() => setIsBookingOpen(true)} />

      {/* Dedicated Feedback & Dual-Branch Google Review QR Page */}
      <FeedbackAndQRSection />

      {/* Live Appointment Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />
    </main>
  );
}