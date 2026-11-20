// app/admin/page.tsx
"use client";

import Navbar from "@/components/layout/Navbar";
import StaffPortal from "@/components/admin/StaffPortal";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      {/* Shared Top Navbar */}
      <Navbar />

      {/* Back to Patient Website Link */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-teal-900"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Patient Website</span>
        </Link>
      </div>

      {/* Staff Login & Live Timetable Dashboard */}
      <StaffPortal />
    </main>
  );
}