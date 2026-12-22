// components/layout/Navbar.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { Phone, MapPin, Calendar, Menu, X, Clock } from "lucide-react";

interface NavbarProps {
  onOpenBooking?: () => void;
}

export default function Navbar({ onOpenBooking }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-100 shadow-sm">
      {/* Top Bar: Mulund East Locations & Quick Contact */}
      <div className="bg-teal-900 text-teal-100 text-xs py-2 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4 flex-wrap justify-center sm:justify-start">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-teal-300" />
              <strong className="text-white">Mulund East Branches:</strong> Shreeji Avenue &amp; Sajjan Wadi
            </span>
            <span className="hidden md:flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-teal-300" />
              Mon - Sat: 10:00 AM - 1:00 PM &amp; 6:00 PM - 9:00 PM
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="tel:+919372891600"
              className="flex items-center gap-1 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-teal-300" />
              <span>+91 93728 91600</span>
            </a>
            <span className="hidden sm:inline text-teal-600">|</span>
            <span className="bg-teal-500/20 text-teal-200 text-[10px] font-semibold px-2 py-0.5 rounded-full border border-teal-500/30">
              2 Branches in Mulund East
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Clinic Brand & Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-12 h-12 rounded-xl bg-white border border-teal-100 shadow-xs flex items-center justify-center shrink-0 overflow-hidden">
  <img
    src="/images/clinic-logo.png"
    alt="Dr. Salaskar's Dental Clinic Logo"
    className="w-full h-full object-contain scale-[2.2]"
  />
</div>
            <div>
              <span className="font-extrabold text-base sm:text-lg lg:text-xl text-slate-900 tracking-tight block leading-none">
                Dr. Salaskar’s Dental Clinic
              </span>
              <span className="text-[11px] font-medium text-teal-600 tracking-wider uppercase block mt-0.5">
                Mulund East
              </span>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <Link href="/" className="hover:text-teal-600 transition-colors">
              Home
            </Link>
            <Link href="/treatments" className="hover:text-teal-600 transition-colors">
              Treatments
            </Link>
            <Link href="/branches" className="hover:text-teal-600 transition-colors">
              Branches &amp; Timings
            </Link>
            <Link href="/about" className="hover:text-teal-600 transition-colors">
              About Us
            </Link>
            <Link href="/reviews" className="hover:text-teal-600 transition-colors">
              Reviews
            </Link>
            <Link href="/admin" className="text-slate-400 hover:text-slate-700 text-xs">
              Staff Login
            </Link>
          </nav>

          {/* Call-to-Action Button */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={onOpenBooking}
              className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm px-5 py-2.5 rounded-xl shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
            </button>
          </div>

          {/* Mobile Menu Icon */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white px-4 pt-3 pb-6 space-y-3">
          <Link
            href="/"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-slate-700 hover:bg-teal-50 hover:text-teal-600"
          >
            Home
          </Link>
          <Link
            href="/treatments"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-slate-700 hover:bg-teal-50 hover:text-teal-600"
          >
            Treatments
          </Link>
          <Link
            href="/branches"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-slate-700 hover:bg-teal-50 hover:text-teal-600"
          >
            Branches &amp; Timings
          </Link>
          <Link
            href="/about"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-slate-700 hover:bg-teal-50 hover:text-teal-600"
          >
            About Us
          </Link>
          <Link
            href="/reviews"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-slate-700 hover:bg-teal-50 hover:text-teal-600"
          >
            Reviews
          </Link>
          <Link
            href="/admin"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm text-slate-500 hover:text-slate-800"
          >
            Staff Dashboard Login
          </Link>
          <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              onOpenBooking?.();
            }}
            className="w-full mt-2 flex items-center justify-center gap-2 bg-teal-600 text-white font-semibold py-3 rounded-xl shadow-md"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Appointment</span>
          </button>
        </div>
      )}
    </header>
  );
}