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
  Info,
  MessageCircle,
} from "lucide-react";
import { getSendToClinicWhatsAppUrl } from "@/lib/whatsapp";
import {
  BranchName,
  MORNING_SLOTS,
  EVENING_SLOTS,
} from "@/lib/appointmentsStore";
import {
  validateAppointmentForm,
  ValidationResult,
  isSlotInPast,
  getLocalDateString,
} from "@/lib/validation";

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

const ALL_CLINIC_SLOTS = [...MORNING_SLOTS, ...EVENING_SLOTS];

export default function BookingModal({
  isOpen,
  onClose,
  defaultBranch = "Shreeji Avenue",
  defaultTreatment,
}: BookingModalProps) {
  const [branch, setBranch] = useState<BranchName>(defaultBranch);
  const [date, setDate] = useState<string>("");
  const [minDate, setMinDate] = useState<string>("");
  const [rolledOverToTomorrow, setRolledOverToTomorrow] =
    useState<boolean>(false);
  const [nowTick, setNowTick] = useState<Date | null>(null);

  const [selectedSlot, setSelectedSlot] = useState<string>("");
  const [treatment, setTreatment] = useState<string>(TREATMENT_CHOICES[0]);
  const [patientName, setPatientName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  const [bookedSlots, setBookedSlots] = useState<string[]>([]);
  const [loadingSlots, setLoadingSlots] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [fieldErrors, setFieldErrors] = useState<ValidationResult["errors"]>(
    {}
  );
  const [confirmedBooking, setConfirmedBooking] =
    useState<DBAppointment | null>(null);

  const syncClockAndDefaultDate = useCallback(() => {
    const current = new Date();
    setNowTick(current);

    const todayStr = getLocalDateString(0, current);
    const tomorrowStr = getLocalDateString(1, current);

    const hasUpcomingToday = ALL_CLINIC_SLOTS.some(
      (slot) => !isSlotInPast(todayStr, slot, current)
    );

    if (!hasUpcomingToday) {
      setMinDate(tomorrowStr);
      setDate((prev) => (!prev || prev <= todayStr ? tomorrowStr : prev));
      setRolledOverToTomorrow(true);
    } else {
      setMinDate(todayStr);
      setDate((prev) => (!prev || prev < todayStr ? todayStr : prev));
      setRolledOverToTomorrow(false);
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    syncClockAndDefaultDate();
    const interval = setInterval(syncClockAndDefaultDate, 30_000);
    return () => clearInterval(interval);
  }, [isOpen, syncClockAndDefaultDate]);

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
      setFieldErrors({});
    }
  }, [isOpen, defaultBranch, defaultTreatment]);

  useEffect(() => {
    if (
      nowTick &&
      date &&
      selectedSlot &&
      isSlotInPast(date, selectedSlot, nowTick)
    ) {
      setSelectedSlot("");
    }
  }, [date, selectedSlot, nowTick]);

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
    setErrorMsg("");

    const validation = validateAppointmentForm({
      patientName,
      phone,
      branch,
      treatment,
      date,
      timeSlot: selectedSlot,
      notes,
    });

    if (!validation.isValid || !validation.sanitized) {
      setFieldErrors(validation.errors);
      setErrorMsg("Please fix the highlighted fields below before confirming.");
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...validation.sanitized,
          status: "Pending",
          source: "Online Patient",
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setErrorMsg(data.error || "Could not reserve slot. Please try another.");
        await fetchLiveSlots();
        return;
      }

      setConfirmedBooking(data.appointment);
      setPatientName("");
      setPhone("");
      setNotes("");
      setSelectedSlot("");
      setFieldErrors({});
      window.dispatchEvent(new Event("appointments-updated"));
    } catch {
      setErrorMsg("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const renderSlotButton = (slot: string) => {
    const isBooked = bookedSlots.includes(slot);
    const isPassed = nowTick && date ? isSlotInPast(date, slot, nowTick) : false;
    const isDisabled = isBooked || isPassed;
    const isSelected = selectedSlot === slot;

    return (
      <button
        key={slot}
        type="button"
        disabled={isDisabled}
        title={
          isBooked
            ? "Already booked"
            : isPassed
            ? "Time has passed for today"
            : `Select ${slot}`
        }
        onClick={() => {
          setSelectedSlot(slot);
          setFieldErrors((prev) => ({ ...prev, timeSlot: undefined }));
        }}
        className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all ${
          isDisabled
            ? "bg-slate-100 text-slate-400 border-slate-200 line-through cursor-not-allowed opacity-70"
            : isSelected
            ? "bg-teal-600 text-white border-teal-600 shadow-sm cursor-pointer"
            : "bg-white text-slate-800 border-slate-200 hover:border-teal-400 cursor-pointer"
        }`}
      >
        {slot}
      </button>
    );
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

        {/* VIEW A: SUCCESS CONFIRMATION RECEIPT */}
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
                Thank you, <strong>{confirmedBooking.patientName}</strong>. Your
                slot has been saved on Dr. Ramika’s live clinic schedule.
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
                <span className="text-slate-500">Date &amp; Time:</span>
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

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={getSendToClinicWhatsAppUrl(confirmedBooking)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-md transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send Receipt to My WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm px-6 py-3.5 rounded-xl transition-all cursor-pointer"
              >
                Done &amp; Return
              </button>
            </div>
          </div>
        ) : (
          /* VIEW B: INTERACTIVE REAL-TIME BOOKING FORM */
          <form
            onSubmit={handleSubmit}
            noValidate
            className="p-6 sm:p-8 space-y-5 max-h-[82vh] overflow-y-auto"
          >
            {rolledOverToTomorrow && (
              <div className="flex items-start gap-2.5 rounded-2xl bg-sky-50 border border-sky-200 px-4 py-3 text-xs text-sky-900">
                <Info className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                <span>
                  Today’s OPD hours have ended. Showing available slots starting{" "}
                  <strong>tomorrow ({date})</strong>.
                </span>
              </div>
            )}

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
                  2. Preferred Date *
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-teal-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="date"
                    min={minDate}
                    value={date}
                    onChange={(e) => {
                      setDate(e.target.value);
                      setFieldErrors((prev) => ({ ...prev, date: undefined }));
                    }}
                    className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 ${
                      fieldErrors.date
                        ? "border-red-400 focus:ring-red-400 bg-red-50/30"
                        : "border-slate-200 focus:ring-teal-500"
                    }`}
                  />
                </div>
                {fieldErrors.date && (
                  <p className="text-xs text-red-600 font-medium mt-1">
                    {fieldErrors.date}
                  </p>
                )}
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block mb-1.5">
                  3. Treatment / Concern *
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

            {/* Step 3: Live Available Time Slots */}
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
                  Grayed slots are past or booked
                </span>
              </div>

              {fieldErrors.timeSlot && (
                <p className="text-xs text-red-600 font-medium">
                  {fieldErrors.timeSlot}
                </p>
              )}

              {/* Morning OPD */}
              <div>
                <span className="text-[11px] font-semibold text-slate-500 block mb-1.5">
                  Morning OPD (10:00 AM – 1:00 PM)
                </span>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {MORNING_SLOTS.map(renderSlotButton)}
                </div>
              </div>

              {/* Evening OPD */}
              <div>
                <span className="text-[11px] font-semibold text-slate-500 block mb-1.5">
                  Evening OPD (6:00 PM – 9:00 PM)
                </span>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {EVENING_SLOTS.map(renderSlotButton)}
                </div>
              </div>
            </div>

            {/* Step 4: Validated Patient Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block mb-1">
                  5. Your Full Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    maxLength={60}
                    value={patientName}
                    onChange={(e) => {
                      setPatientName(e.target.value);
                      setFieldErrors((prev) => ({
                        ...prev,
                        patientName: undefined,
                      }));
                    }}
                    placeholder="e.g., Rohan Kulkarni"
                    className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 ${
                      fieldErrors.patientName
                        ? "border-red-400 focus:ring-red-400 bg-red-50/30"
                        : "border-slate-200 focus:ring-teal-500"
                    }`}
                  />
                </div>
                {fieldErrors.patientName && (
                  <p className="text-xs text-red-600 font-medium mt-1">
                    {fieldErrors.patientName}
                  </p>
                )}
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block mb-1">
                  6. 10-Digit Mobile Number *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={14}
                    value={phone}
                    onChange={(e) => {
                      const cleaned = e.target.value.replace(/[^\d+\s-]/g, "");
                      setPhone(cleaned);
                      setFieldErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder="e.g., 98200 12345"
                    className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 ${
                      fieldErrors.phone
                        ? "border-red-400 focus:ring-red-400 bg-red-50/30"
                        : "border-slate-200 focus:ring-teal-500"
                    }`}
                  />
                </div>
                {fieldErrors.phone && (
                  <p className="text-xs text-red-600 font-medium mt-1">
                    {fieldErrors.phone}
                  </p>
                )}
              </div>
            </div>

            {/* Optional Note */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-[11px] font-semibold text-slate-500">
                  Additional Notes (Optional)
                </span>
                <span className="text-[11px] text-slate-400">
                  {notes.length}/250
                </span>
              </div>
              <input
                type="text"
                maxLength={250}
                value={notes}
                onChange={(e) => {
                  setNotes(e.target.value);
                  setFieldErrors((prev) => ({ ...prev, notes: undefined }));
                }}
                placeholder="Any tooth pain details or preferred notes for Dr. Ramika (optional)"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              {fieldErrors.notes && (
                <p className="text-xs text-red-600 font-medium mt-1">
                  {fieldErrors.notes}
                </p>
              )}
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
                disabled={submitting}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl font-bold text-sm shadow-md transition-all bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white cursor-pointer"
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