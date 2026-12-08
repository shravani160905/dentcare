// components/booking/BookingModal.tsx
"use client";

import { useState, useEffect, useCallback } from "react";
import {
  X,
  Calendar,
  Clock,
  MapPin,
  User,
  Phone,
  Stethoscope,
  CheckCircle2,
  Sparkles,
  AlertCircle,
} from "lucide-react";
import {
  BranchName,
  MORNING_SLOTS,
  EVENING_SLOTS,
  getRelativeDateString,
} from "@/lib/appointmentsStore";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultBranch?: BranchName;
  defaultTreatment?: string;
}

interface DBAppointment {
  id: string;
  bookingCode: string;
  patientName: string;
  phone: string;
  branch: string;
  treatment: string;
  date: string;
  timeSlot: string;
  status: string;
  notes?: string | null;
}

const TREATMENT_CHOICES = [
  "General Dental Checkup & Consultation",
  "Tooth-Colored Composite Fillings",
  "Painless Single-Visit Root Canal (RCT)",
  "Dental Implants Consultation",
  "Clear Aligners & Braces",
  "Ultrasonic Scaling & Air Polishing",
  "Deep Gum Care & Laser Periodontics",
  "Clinical Laser Teeth Whitening",
  "Dentures & Crown/Bridge Work",
  "Wisdom Tooth / Gentle Extraction",
];

export default function BookingModal({
  isOpen,
  onClose,
  defaultBranch = "Shreeji Avenue",
  defaultTreatment,
}: BookingModalProps) {
  const [branch, setBranch] = useState<BranchName>(defaultBranch);
  const [date, setDate] = useState<string>("");
  const [minDate, setMinDate] = useState<string>("");
  const [selectedSlot, setSelectedSlot] = useState<string>("");
  const [treatment, setTreatment] = useState<string>(TREATMENT_CHOICES[0]);
  const [patientName, setPatientName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  const [bookedSlots, setBookedSlots] = useState<string[]>([]);
  const [loadingSlots, setLoadingSlots] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [confirmedBooking, setConfirmedBooking] =
    useState<DBAppointment | null>(null);

  // Initialize dates safely on client mount
  useEffect(() => {
    const today = getRelativeDateString(0);
    setMinDate(today);
    setDate((prev) => prev || today);
  }, []);

  // Sync pre-selected branch or treatment when modal opens
  useEffect(() => {
    if (isOpen) {
      if (defaultBranch) setBranch(defaultBranch);
      if (defaultTreatment) {
        const matched = TREATMENT_CHOICES.find(
          (item) => item.toLowerCase() === defaultTreatment.toLowerCase()
        );
        setTreatment(matched || defaultTreatment);
      }
      setConfirmedBooking(null);
      setSelectedSlot("");
      setErrorMsg("");
    }
  }, [isOpen, defaultBranch, defaultTreatment]);

  // Fetch taken slots from Supabase PostgreSQL whenever branch or date changes
  const fetchLiveSlots = useCallback(async () => {
    if (!date || !isOpen) return;
    setLoadingSlots(true);
    try {
      const res = await fetch(
        `/api/appointments?branch=${encodeURIComponent(branch)}&date=${encodeURIComponent(date)}`
      );
      const data = await res.json();
      if (res.ok && Array.isArray(data.appointments)) {
        const taken = data.appointments
          .filter((apt: DBAppointment) => apt.status !== "Cancelled")
          .map((apt: DBAppointment) => apt.timeSlot);
        setBookedSlots(taken);
        setSelectedSlot((prev) => (taken.includes(prev) ? "" : prev));
      }
    } catch (err) {
      console.error("Failed to fetch live slots:", err);
    } finally {
      setLoadingSlots(false);
    }
  }, [branch, date, isOpen]);

  useEffect(() => {
    fetchLiveSlots();
  }, [fetchLiveSlots]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlot || !patientName.trim() || !phone.trim() || !date) return;

    setSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientName: patientName.trim(),
          phone: phone.trim(),
          treatment,
          branch,
          date,
          timeSlot: selectedSlot,
          status: "Pending",
          source: "Online Patient",
          notes: notes.trim() || undefined,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || "Could not reserve slot. Please try another.");
        await fetchLiveSlots();
        return;
      }

      setConfirmedBooking(data.appointment);
      setPatientName("");
      setPhone("");
      setNotes("");
      setSelectedSlot("");
      window.dispatchEvent(new Event("appointments-updated"));
    } catch {
      setErrorMsg("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-xs p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-auto">
        {/* Top Modal Header */}
        <div className="bg-gradient-to-r from-teal-900 to-slate-900 px-6 py-5 text-white flex items-center justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-teal-300">
              <Sparkles className="w-3.5 h-3.5" />
              Dr. Salaskar’s Dental Clinic
            </span>
            <h2
              id="booking-modal-title"
              className="text-xl sm:text-2xl font-extrabold tracking-tight mt-0.5"
            >
              Book Your Dental Visit
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* =================================================== */}
        {/* VIEW A: SUCCESS CONFIRMATION RECEIPT                */}
        {/* =================================================== */}
        {confirmedBooking ? (
          <div className="p-6 sm:p-10 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-teal-50 border-2 border-teal-500 text-teal-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div className="space-y-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-full">
                Booking ID: {confirmedBooking.bookingCode}
              </span>
              <h3 className="text-2xl font-extrabold text-slate-900 pt-1">
                Appointment Request Received!
              </h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Thank you, <strong>{confirmedBooking.patientName}</strong>. Your slot has been saved on Dr. Ramika’s live clinic schedule.
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200/80 text-left max-w-md mx-auto space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Branch:</span>
                <span className="font-bold text-slate-900">
                  {confirmedBooking.branch} (Mulund East)
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Date & Time:</span>
                <span className="font-bold text-teal-700">
                  {confirmedBooking.date} at {confirmedBooking.timeSlot}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Treatment:</span>
                <span className="font-semibold text-slate-800 text-right">
                  {confirmedBooking.treatment}
                </span>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onClose}
                className="bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm px-8 py-3.5 rounded-xl shadow-md transition-all cursor-pointer"
              >
                Done & Return to Website
              </button>
            </div>
          </div>
        ) : (
          /* =================================================== */
          /* VIEW B: INTERACTIVE SLOT & PATIENT BOOKING FORM     */
          /* =================================================== */
          <form
            onSubmit={handleSubmit}
            className="p-6 sm:p-8 space-y-5 max-h-[82vh] overflow-y-auto"
          >
            {errorMsg && (
              <div className="flex items-center gap-2 rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-xs sm:text-sm font-medium text-red-700">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Step 1: Select Mulund East Branch */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block mb-2">
                1. Choose Mulund East Branch
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(["Shreeji Avenue", "Sajjan Wadi"] as BranchName[]).map((b) => {
                  const active = branch === b;
                  return (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setBranch(b)}
                      className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-start gap-2.5 ${
                        active
                          ? "bg-teal-50 border-teal-600 ring-1 ring-teal-600"
                          : "bg-white border-slate-200 hover:border-teal-300"
                      }`}
                    >
                      <MapPin
                        className={`w-4 h-4 mt-0.5 shrink-0 ${
                          active ? "text-teal-700" : "text-slate-400"
                        }`}
                      />
                      <div>
                        <span className="text-sm font-bold text-slate-900 block">
                          {b}
                        </span>
                        <span className="text-[11px] text-slate-500">
                          {b === "Shreeji Avenue"
                            ? "Mahatma Phule Rd, Near Station"
                            : "Near ITI Gate, Chafekar Bandhu Marg"}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Select Date & Treatment */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block mb-1.5">
                  2. Preferred Date
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-teal-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="date"
                    required
                    min={minDate}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block mb-1.5">
                  3. Treatment / Concern
                </label>
                <div className="relative">
                  <Stethoscope className="w-4 h-4 text-teal-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <select
                    value={treatment}
                    onChange={(e) => setTreatment(e.target.value)}
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                  >
                    {!TREATMENT_CHOICES.includes(treatment) && (
                      <option value={treatment}>{treatment}</option>
                    )}
                    {TREATMENT_CHOICES.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Step 3: Live Available Time Slots (Blocks double-booking!) */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-teal-600" />
                  <span>
                    4. Select Available Time Slot *{" "}
                    {loadingSlots && (
                      <span className="text-teal-600 font-normal normal-case">
                        (Syncing...)
                      </span>
                    )}
                  </span>
                </label>
                <span className="text-[11px] text-slate-500">
                  Grayed slots are already booked
                </span>
              </div>

              {/* Morning OPD */}
              <div>
                <span className="text-[11px] font-semibold text-slate-500 block mb-1.5">
                  Morning OPD (10:00 AM – 1:30 PM)
                </span>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {MORNING_SLOTS.map((slot) => {
                    const isBooked = bookedSlots.includes(slot);
                    const isSelected = selectedSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        disabled={isBooked}
                        onClick={() => setSelectedSlot(slot)}
                        className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all ${
                          isBooked
                            ? "bg-slate-100 text-slate-400 border-slate-200 line-through cursor-not-allowed"
                            : isSelected
                            ? "bg-teal-600 text-white border-teal-600 shadow-sm cursor-pointer"
                            : "bg-white text-slate-800 border-slate-200 hover:border-teal-400 cursor-pointer"
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Evening OPD */}
              <div>
                <span className="text-[11px] font-semibold text-slate-500 block mb-1.5">
                  Evening OPD (5:00 PM – 9:00 PM)
                </span>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {EVENING_SLOTS.map((slot) => {
                    const isBooked = bookedSlots.includes(slot);
                    const isSelected = selectedSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        disabled={isBooked}
                        onClick={() => setSelectedSlot(slot)}
                        className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all ${
                          isBooked
                            ? "bg-slate-100 text-slate-400 border-slate-200 line-through cursor-not-allowed"
                            : isSelected
                            ? "bg-teal-600 text-white border-teal-600 shadow-sm cursor-pointer"
                            : "bg-white text-slate-800 border-slate-200 hover:border-teal-400 cursor-pointer"
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Step 4: Patient Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block mb-1">
                  5. Your Full Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="Enter patient name"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block mb-1">
                  6. Mobile Number *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g., 98200 12345"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>
            </div>

            {/* Optional Note */}
            <div>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Any tooth pain details or preferred notes for Dr. Ramika (optional)"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-100">
              <span className="text-xs text-slate-500">
                {selectedSlot ? (
                  <>
                    Selected:{" "}
                    <strong className="text-teal-700">
                      {selectedSlot} ({branch})
                    </strong>
                  </>
                ) : (
                  "Please select a time slot above to confirm"
                )}
              </span>

              <button
                type="submit"
                disabled={!selectedSlot || submitting}
                className={`w-full sm:w-auto px-7 py-3.5 rounded-xl font-bold text-sm shadow-md transition-all ${
                  selectedSlot && !submitting
                    ? "bg-teal-600 hover:bg-teal-700 text-white cursor-pointer"
                    : "bg-slate-200 text-slate-400 cursor-not-allowed"
                }`}
              >
                {submitting ? "Saving Booking..." : "Confirm Appointment"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}