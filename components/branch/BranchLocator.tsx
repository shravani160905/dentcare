// components/branch/BranchLocator.tsx
"use client";

import { useState } from "react";
import {
  MapPin,
  Clock,
  Phone,
  Navigation,
  Calendar,
  CheckCircle2,
  Building2,
} from "lucide-react";

interface BranchInfo {
  id: string;
  name: string;
  shortName: string;
  address: string;
  landmark: string;
  phone: string;
  morningTiming: string;
  eveningTiming: string;
  closedOn: string;
  highlights: string[];
  mapEmbedUrl: string;
  directionsUrl: string;
}

const mulundBranches: BranchInfo[] = [
  {
    id: "shreeji-avenue",
    name: "Salaskar Dental Clinic — Shreeji Avenue",
    shortName: "Shreeji Avenue Branch",
    address:
      "Shreeji Avenue, Mahatma Phule Road, Mulund East, Mumbai, Maharashtra 400081",
    landmark: "Near Mulund East Railway Station",
    phone: "+91 98200 00000",
    morningTiming: "10:00 AM – 1:30 PM",
    eveningTiming: "5:00 PM – 9:00 PM",
    closedOn: "Sunday (Prior Appointment Only)",
    highlights: [
      "2-Min Walk from Mulund East Station",
      "Digital X-Ray & Implant Suite",
      "Wheelchair & Senior-Friendly Access",
    ],
    mapEmbedUrl:
      "https://www.google.com/maps?q=Shreeji+Avenue+Mahatma+Phule+Road+Mulund+East+Mumbai&output=embed",
    directionsUrl:
      "https://maps.google.com/?q=Shreeji+Avenue+Mahatma+Phule+Road+Mulund+East+Mumbai",
  },
  {
    id: "sajjan-wadi",
    name: "Salaskar Dental Clinic — Sajjan Wadi",
    shortName: "Sajjan Wadi Branch",
    address:
      "Shop No. 4, Sajjan Wadi, Near ITI Gate, Chafekar Bandhu Marg, Mulund East, Mumbai 400081",
    landmark: "Next to ITI Gate, Chafekar Bandhu Marg",
    phone: "+91 98200 11111",
    morningTiming: "10:30 AM – 2:00 PM",
    eveningTiming: "5:30 PM – 9:30 PM",
    closedOn: "Sunday (Prior Appointment Only)",
    highlights: [
      "Extended Evening OPD till 9:30 PM",
      "Dedicated Orthodontics & Aligners Bay",
      "Easy Two-Wheeler & Car Parking Nearby",
    ],
    mapEmbedUrl:
      "https://www.google.com/maps?q=Chafekar+Bandhu+Marg+Mulund+East+Mumbai&output=embed",
    directionsUrl:
      "https://maps.google.com/?q=Chafekar+Bandhu+Marg+Mulund+East+Mumbai",
  },
];

interface BranchLocatorProps {
  onBookBranch: (branchName: string) => void;
}

export default function BranchLocator({ onBookBranch }: BranchLocatorProps) {
  const [selectedBranchId, setSelectedBranchId] = useState<string>(
    mulundBranches[0].id
  );

  const activeBranch =
    mulundBranches.find((b) => b.id === selectedBranchId) || mulundBranches[0];

  return (
    <section id="branches" className="py-16 lg:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 bg-teal-50 text-teal-700 text-xs font-bold px-3.5 py-1.5 rounded-full border border-teal-200">
            <Building2 className="w-3.5 h-3.5" />
            <span>2 Convenient Locations in Mulund East</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Visit Our Mulund East Clinics
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Choose the branch closest to you—both clinics maintain identical sterilization standards, digital records, and flexible morning & evening OPD hours.
          </p>
        </div>

        {/* Interactive Branch Switcher Tabs */}
        <div className="flex flex-col sm:flex-row justify-center gap-3 mb-10">
          {mulundBranches.map((branch) => {
            const isSelected = branch.id === selectedBranchId;
            return (
              <button
                key={branch.id}
                type="button"
                onClick={() => setSelectedBranchId(branch.id)}
                className={`flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl font-bold text-sm sm:text-base transition-all cursor-pointer border ${
                  isSelected
                    ? "bg-teal-600 text-white border-teal-600 shadow-lg shadow-teal-600/20"
                    : "bg-white text-slate-700 border-slate-200 hover:border-teal-300 hover:bg-teal-50/40"
                }`}
              >
                <MapPin
                  className={`w-4 h-4 ${
                    isSelected ? "text-teal-200" : "text-teal-600"
                  }`}
                />
                <span>{branch.shortName}</span>
              </button>
            );
          })}
        </div>

        {/* Active Branch Details + Interactive Map Card */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Details Column */}
            <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div>
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-100 mb-2">
                    Mulund East, Mumbai 400081
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                    {activeBranch.name}
                  </h3>
                </div>

                {/* Address & Landmark */}
                <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <MapPin className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-slate-800 leading-relaxed">
                      {activeBranch.address}
                    </p>
                    <p className="text-xs font-medium text-teal-700">
                      Landmark: {activeBranch.landmark}
                    </p>
                  </div>
                </div>

                {/* OPD Timings Card */}
                <div className="p-4 rounded-2xl bg-teal-50/60 border border-teal-100 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-800">
                    <Clock className="w-4 h-4 text-teal-600" />
                    <span>OPD Timings (Monday – Saturday)</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div className="bg-white px-3.5 py-2.5 rounded-xl border border-teal-100/80">
                      <span className="text-[11px] font-medium text-slate-500 block">
                        Morning Session
                      </span>
                      <span className="text-sm font-bold text-slate-900">
                        {activeBranch.morningTiming}
                      </span>
                    </div>
                    <div className="bg-white px-3.5 py-2.5 rounded-xl border border-teal-100/80">
                      <span className="text-[11px] font-medium text-slate-500 block">
                        Evening Session
                      </span>
                      <span className="text-sm font-bold text-slate-900">
                        {activeBranch.eveningTiming}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 pt-1">
                    <strong>Sunday:</strong> {activeBranch.closedOn}
                  </p>
                </div>

                {/* Branch Highlights */}
                <ul className="space-y-2">
                  {activeBranch.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => onBookBranch(activeBranch.shortName)}
                  className="flex-1 flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm px-5 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book at This Branch</span>
                </button>

                <a
                  href={`tel:${activeBranch.phone.replace(/\s+/g, "")}`}
                  className="flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm px-5 py-3.5 rounded-xl transition-colors"
                >
                  <Phone className="w-4 h-4 text-teal-700" />
                  <span>{activeBranch.phone}</span>
                </a>

                <a
                  href={activeBranch.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm px-4 py-3.5 rounded-xl border border-slate-200 transition-colors"
                >
                  <Navigation className="w-4 h-4 text-teal-600" />
                  <span>Directions</span>
                </a>
              </div>
            </div>

            {/* Right Interactive Google Map Column */}
            <div className="lg:col-span-6 min-h-[340px] lg:min-h-full bg-slate-200 relative">
              <iframe
                key={activeBranch.id}
                src={activeBranch.mapEmbedUrl}
                title={activeBranch.name}
                className="w-full h-full min-h-[360px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}