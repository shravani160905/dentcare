// components/admin/StaffPortal.tsx
"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  LogOut,
  Calendar,
  Clock,
  Phone,
  MapPin,
  CheckCircle2,
  XCircle,
  UserCheck,
  ShieldCheck,
  Sparkles,
  Search,
  Plus,
  LayoutGrid,
  List,
  UserPlus,
  RefreshCw,
  MessageCircle,
} from "lucide-react";
import {
  AppointmentStatus,
  BranchName,
  ALL_TIME_SLOTS,
  getRelativeDateString,
} from "@/lib/appointmentsStore";
import { validateAppointmentForm, ValidationResult } from "@/lib/validation";
import { getSendToPatientWhatsAppUrl } from "@/lib/whatsapp";

interface DBAppointment {
  id: string;
  bookingCode: string;
  patientName: string;
  phone: string;
  email?: string | null;
  branch: BranchName;
  treatment: string;
  date: string;
  timeSlot: string;
  source: string;
  status: AppointmentStatus;
  notes?: string | null;
}

const DEMO_EMAIL = "staff@salaskardental.com";
const DEMO_PASSWORD = "clinic123";

const TREATMENT_OPTIONS = [
  "General Dental Checkup & Consultation",
  "Single-Visit Root Canal (RCT)",
  "Dental Implants Consultation",
  "Clear Aligners & Braces",
  "Teeth Whitening & Polishing",
  "Ultrasonic Scaling & Gum Care",
  "Tooth-Colored Composite Filling",
  "Zirconia Crown / Bridge",
  "Wisdom Tooth / Gentle Extraction",
  "Dentures & Prosthetics",
];

export default function StaffPortal() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");

  // Live appointments synced with Supabase PostgreSQL
  const [appointments, setAppointments] = useState<DBAppointment[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [viewMode, setViewMode] = useState<"timetable" | "table">("timetable");
  const [selectedBranch, setSelectedBranch] = useState<BranchName>("Shreeji Avenue");
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Add Walk-In / Doctor Appointment Form State
  const [showAddForm, setShowAddForm] = useState(false);
  const [newPatientName, setNewPatientName] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newTreatment, setNewTreatment] = useState(TREATMENT_OPTIONS[0]);
  const [newBranch, setNewBranch] = useState<BranchName>("Shreeji Avenue");
  const [newDate, setNewDate] = useState<string>("");
  const [newTimeSlot, setNewTimeSlot] = useState<string>("08:00 PM");
  const [newNotes, setNewNotes] = useState("");
  const [savingSlot, setSavingSlot] = useState(false);
  const [formBanner, setFormBanner] = useState("");
  const [formError, setFormError] = useState("");
  const [staffFieldErrors, setStaffFieldErrors] = useState<
    ValidationResult["errors"]
  >({});

  const fetchAppointments = useCallback(async () => {
    setLoadingData(true);
    try {
      const res = await fetch("/api/appointments", { cache: "no-store" });
      const data = await res.json();
      if (res.ok && Array.isArray(data.appointments)) {
        setAppointments(data.appointments);
      }
    } catch (err) {
      console.error("Failed to fetch appointments from Supabase:", err);
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    const today = getRelativeDateString(0);
    setSelectedDate((prev) => prev || today);
    setNewDate((prev) => prev || today);

    fetchAppointments();
    window.addEventListener("appointments-updated", fetchAppointments);
    return () => {
      window.removeEventListener("appointments-updated", fetchAppointments);
    };
  }, [fetchAppointments]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();

    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setLoginError("Please enter a valid clinic email address.");
      return;
    }

    if (cleanPassword.length < 6) {
      setLoginError("Password must be at least 6 characters.");
      return;
    }

    if (cleanEmail === DEMO_EMAIL && cleanPassword === DEMO_PASSWORD) {
      setIsAuthenticated(true);
      setLoginError("");
      fetchAppointments();
    } else {
      setLoginError(
        "Invalid credentials. Click Auto-Fill below or use staff@salaskardental.com / clinic123."
      );
    }
  };

  const handleDemoFill = () => {
    setEmail(DEMO_EMAIL);
    setPassword(DEMO_PASSWORD);
    setLoginError("");
  };

  const handleOpenQuickSlot = (slotTime: string) => {
    setNewBranch(selectedBranch);
    setNewDate(selectedDate);
    setNewTimeSlot(slotTime);
    setShowAddForm(true);
    setFormBanner("");
    setFormError("");
    setStaffFieldErrors({});
  };

  const handleCreateStaffBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    const validation = validateAppointmentForm(
      {
        patientName: newPatientName,
        phone: newPhone,
        branch: newBranch,
        treatment: newTreatment,
        date: newDate,
        timeSlot: newTimeSlot,
        notes: newNotes,
      },
      { allowPastDate: true }
    );

    if (!validation.isValid || !validation.sanitized) {
      setStaffFieldErrors(validation.errors);
      setFormError("Please fix the highlighted fields below.");
      return;
    }

    setStaffFieldErrors({});
    setSavingSlot(true);

    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...validation.sanitized,
          status: "Confirmed",
          source: "Staff / Doctor",
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        if (data.fieldErrors) setStaffFieldErrors(data.fieldErrors);
        setFormError(data.error || "Could not allot this slot.");
        return;
      }

      await fetchAppointments();
      window.dispatchEvent(new Event("appointments-updated"));

      setSelectedBranch(newBranch);
      setSelectedDate(newDate);
      setNewPatientName("");
      setNewPhone("");
      setNewNotes("");
      setShowAddForm(false);
      setFormBanner(
        `Appointment saved to database for ${newTimeSlot} at ${newBranch} (${newDate})!`
      );
      setTimeout(() => setFormBanner(""), 4500);
    } catch {
      setFormError("Network error while saving slot.");
    } finally {
      setSavingSlot(false);
    }
  };

  const handleStatusChange = async (id: string, status: AppointmentStatus) => {
    setAppointments((prev) =>
      prev.map((apt) => (apt.id === id ? { ...apt, status } : apt))
    );

    try {
      const res = await fetch(`/api/appointments/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });

      if (!res.ok) {
        await fetchAppointments();
        return;
      }

      window.dispatchEvent(new Event("appointments-updated"));
    } catch {
      await fetchAppointments();
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setEmail("");
    setPassword("");
  };

  const confirmedCount = appointments.filter((a) => a.status === "Confirmed").length;
  const pendingCount = appointments.filter((a) => a.status === "Pending").length;
  const completedCount = appointments.filter((a) => a.status === "Completed").length;

  const dayBranchAppointments = appointments.filter(
    (apt) =>
      apt.branch === selectedBranch &&
      apt.date === selectedDate &&
      apt.status !== "Cancelled"
  );

  const filteredTableAppointments = appointments.filter((apt) => {
    const matchesBranch = apt.branch === selectedBranch;
    const matchesSearch =
      apt.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.treatment.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.bookingCode.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesBranch && matchesSearch;
  });

  // VIEW 1: CLEAN STAFF LOGIN SCREEN
  if (!isAuthenticated) {
    return (
      <section className="py-12 lg:py-20 bg-slate-50">
        <div className="max-w-md mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xl overflow-hidden">
            <div className="bg-gradient-to-r from-teal-900 to-slate-900 p-7 text-white text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-teal-500/20 border border-teal-400/30 flex items-center justify-center mx-auto mb-2">
                <ShieldCheck className="w-6 h-6 text-teal-300" />
              </div>
              <h1 className="text-2xl font-extrabold tracking-tight">
                Clinic Staff Portal
              </h1>
              <p className="text-xs text-teal-100/80">
                Dr. Salaskar’s Dental Clinic — Mulund East
              </p>
            </div>

            <form onSubmit={handleLogin} noValidate className="p-6 sm:p-8 space-y-5">
              {loginError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
                  {loginError}
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">
                  Staff Email ID
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setLoginError("");
                    }}
                    placeholder="staff@salaskardental.com"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setLoginError("");
                    }}
                    placeholder="Enter clinic password"
                    className="w-full pl-10 pr-11 py-3 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                    aria-label="Toggle password"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer"
              >
                Sign In to Dashboard
              </button>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70 flex items-center justify-between gap-3">
                <div className="text-[11px] text-slate-600 leading-relaxed">
                  <span className="font-bold text-slate-800 block">
                    Demo Presentation Login:
                  </span>
                  <span>{DEMO_EMAIL}</span> • <span>{DEMO_PASSWORD}</span>
                </div>
                <button
                  type="button"
                  onClick={handleDemoFill}
                  className="shrink-0 text-xs font-bold text-teal-700 bg-teal-50 hover:bg-teal-100 border border-teal-200 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                >
                  Auto-Fill
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    );
  }

  // VIEW 2: CLINIC STAFF TIMETABLE & DASHBOARD
  return (
    <section className="py-8 lg:py-12 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Header Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-100 mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              Live Supabase Cloud Schedule
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Dr. Ramika’s Appointment Schedule
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Syncs online patient bookings with walk-in &amp; doctor-allotted appointments in real time.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={fetchAppointments}
              title="Refresh from database"
              className="inline-flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs sm:text-sm px-3.5 py-3 rounded-xl border border-slate-200 transition-colors cursor-pointer"
            >
              <RefreshCw
                className={`w-4 h-4 ${loadingData ? "animate-spin text-teal-600" : ""}`}
              />
              <span>Sync</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setNewBranch(selectedBranch);
                setNewDate(selectedDate);
                setFormError("");
                setStaffFieldErrors({});
                setShowAddForm(!showAddForm);
              }}
              className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-md transition-all cursor-pointer"
            >
              <UserPlus className="w-4 h-4" />
              <span>
                {showAddForm ? "Close Form" : "+ Add Walk-In / Doctor Slot"}
              </span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 bg-slate-100 hover:bg-rose-50 text-slate-700 hover:text-rose-700 font-bold text-xs sm:text-sm px-4 py-3 rounded-xl border border-slate-200 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Confirmation Toast Banner */}
        {formBanner && (
          <div className="p-4 rounded-2xl bg-teal-600 text-white text-sm font-bold flex items-center gap-2 shadow-md">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>{formBanner}</span>
          </div>
        )}

        {/* EXPANDABLE VALIDATED FORM: Add Walk-In or Doctor-Allotted Appointment */}
        {showAddForm && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-teal-500/40 shadow-xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                  Add Walk-In / Doctor-Allotted Appointment
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Immediately reserves the time slot in Supabase PostgreSQL and blocks double-bookings on the patient website.
                </p>
              </div>
            </div>

            {formError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-semibold">
                {formError}
              </div>
            )}

            <form
              onSubmit={handleCreateStaffBooking}
              noValidate
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">
                  Patient Full Name *
                </label>
                <input
                  type="text"
                  maxLength={60}
                  value={newPatientName}
                  onChange={(e) => {
                    setNewPatientName(e.target.value);
                    setStaffFieldErrors((prev) => ({
                      ...prev,
                      patientName: undefined,
                    }));
                  }}
                  placeholder="e.g., Rohan Mehta"
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 ${
                    staffFieldErrors.patientName
                      ? "border-red-400 focus:ring-red-400 bg-red-50/30"
                      : "border-slate-200 focus:ring-teal-500"
                  }`}
                />
                {staffFieldErrors.patientName && (
                  <p className="text-xs text-red-600 font-medium mt-1">
                    {staffFieldErrors.patientName}
                  </p>
                )}
              </div>

              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">
                  10-Digit Mobile Number *
                </label>
                <input
                  type="tel"
                  inputMode="numeric"
                  maxLength={14}
                  value={newPhone}
                  onChange={(e) => {
                    const cleaned = e.target.value.replace(/[^\d+\s-]/g, "");
                    setNewPhone(cleaned);
                    setStaffFieldErrors((prev) => ({
                      ...prev,
                      phone: undefined,
                    }));
                  }}
                  placeholder="e.g., 98200 12345"
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 ${
                    staffFieldErrors.phone
                      ? "border-red-400 focus:ring-red-400 bg-red-50/30"
                      : "border-slate-200 focus:ring-teal-500"
                  }`}
                />
                {staffFieldErrors.phone && (
                  <p className="text-xs text-red-600 font-medium mt-1">
                    {staffFieldErrors.phone}
                  </p>
                )}
              </div>

              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">
                  Clinic Branch
                </label>
                <select
                  value={newBranch}
                  onChange={(e) => setNewBranch(e.target.value as BranchName)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  <option value="Shreeji Avenue">
                    Shreeji Avenue (Mulund East)
                  </option>
                  <option value="Sajjan Wadi">Sajjan Wadi (Mulund East)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">
                  Appointment Date *
                </label>
                <input
                  type="date"
                  value={newDate}
                  onChange={(e) => {
                    setNewDate(e.target.value);
                    setStaffFieldErrors((prev) => ({
                      ...prev,
                      date: undefined,
                    }));
                  }}
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 ${
                    staffFieldErrors.date
                      ? "border-red-400 focus:ring-red-400 bg-red-50/30"
                      : "border-slate-200 focus:ring-teal-500"
                  }`}
                />
                {staffFieldErrors.date && (
                  <p className="text-xs text-red-600 font-medium mt-1">
                    {staffFieldErrors.date}
                  </p>
                )}
              </div>

              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">
                  Time Slot (Morning / Evening)
                </label>
                <select
                  value={newTimeSlot}
                  onChange={(e) => setNewTimeSlot(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  {ALL_TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">
                  Treatment / Reason
                </label>
                <select
                  value={newTreatment}
                  onChange={(e) => setNewTreatment(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  {TREATMENT_OPTIONS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2 lg:col-span-2">
                <label className="text-xs font-bold text-slate-600 block mb-1">
                  Doctor / Reception Note (Optional • {newNotes.length}/250)
                </label>
                <input
                  type="text"
                  maxLength={250}
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  placeholder="e.g., Given 8:00 PM slot by Dr. Ramika for RCT follow-up"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  disabled={savingSlot}
                  className="w-full bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white font-bold text-sm py-2.5 px-5 rounded-xl shadow-md cursor-pointer"
                >
                  {savingSlot ? "Saving..." : "Save to Timetable"}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Quick Status Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-slate-500">
                Confirmed Visits
              </span>
              <p className="text-2xl font-extrabold text-teal-600 mt-0.5">
                {confirmedCount}
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
              <UserCheck className="w-5 h-5" />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-slate-500">
                Online Pending Approval
              </span>
              <p className="text-2xl font-extrabold text-amber-600 mt-0.5">
                {pendingCount}
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-slate-500">
                Completed Treatments
              </span>
              <p className="text-2xl font-extrabold text-emerald-600 mt-0.5">
                {completedCount}
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Branch Selector, Date Picker & View Toggle */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {(["Shreeji Avenue", "Sajjan Wadi"] as BranchName[]).map(
                (branch) => (
                  <button
                    key={branch}
                    type="button"
                    onClick={() => setSelectedBranch(branch)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      selectedBranch === branch
                        ? "bg-teal-600 text-white shadow-sm"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{branch}</span>
                  </button>
                )
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200">
                <Calendar className="w-4 h-4 text-teal-600" />
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="text-xs font-bold text-slate-800 bg-transparent focus:outline-none"
                />
              </div>

              <div className="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200/70">
                <button
                  type="button"
                  onClick={() => setViewMode("timetable")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    viewMode === "timetable"
                      ? "bg-white text-teal-700 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>Day Timetable</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("table")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    viewMode === "table"
                      ? "bg-white text-teal-700 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <List className="w-3.5 h-3.5" />
                  <span>All List</span>
                </button>
              </div>
            </div>
          </div>

          {/* TIMETABLE GRID VIEW */}
          {viewMode === "timetable" ? (
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                  OPD Timetable — {selectedBranch} ({selectedDate})
                </h2>
                <span className="text-xs font-semibold text-slate-500">
                  {dayBranchAppointments.length} of {ALL_TIME_SLOTS.length} Slots Booked
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {ALL_TIME_SLOTS.map((slot) => {
                  const bookedApt = dayBranchAppointments.find(
                    (a) => a.timeSlot === slot
                  );

                  if (!bookedApt) {
                    return (
                      <div
                        key={slot}
                        className="p-4 rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 flex items-center justify-between gap-3"
                      >
                        <div>
                          <span className="text-sm font-extrabold text-slate-800 block">
                            {slot}
                          </span>
                          <span className="text-xs text-emerald-600 font-semibold">
                            ● Available Slot
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleOpenQuickSlot(slot)}
                          className="inline-flex items-center gap-1 text-xs font-bold text-teal-700 bg-white hover:bg-teal-600 hover:text-white border border-teal-200 px-3 py-2 rounded-xl shadow-xs transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Allot Slot</span>
                        </button>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={slot}
                      className={`p-4 rounded-2xl border shadow-xs flex flex-col justify-between space-y-3 ${
                        bookedApt.status === "Completed"
                          ? "bg-emerald-50/50 border-emerald-200"
                          : bookedApt.status === "Pending"
                          ? "bg-amber-50/50 border-amber-200"
                          : "bg-teal-50/60 border-teal-200"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-sm font-extrabold text-slate-900 block">
                            {slot}
                          </span>
                          <span className="text-[11px] font-bold text-teal-700">
                            {bookedApt.source} • {bookedApt.bookingCode}
                          </span>
                        </div>

                        <span
                          className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                            bookedApt.status === "Confirmed"
                              ? "bg-teal-600 text-white"
                              : bookedApt.status === "Pending"
                              ? "bg-amber-500 text-white"
                              : "bg-emerald-600 text-white"
                          }`}
                        >
                          {bookedApt.status}
                        </span>
                      </div>

                      <div>
                        <p className="text-sm font-bold text-slate-900">
                          {bookedApt.patientName}
                        </p>
                        <p className="text-xs text-slate-600 mt-0.5">
                          {bookedApt.treatment}
                        </p>
                        <p className="text-[11px] text-slate-500 mt-1">
                          {bookedApt.phone}
                        </p>
                        {bookedApt.notes && (
                          <p className="text-[11px] italic text-teal-800 mt-1 bg-white/70 px-2 py-1 rounded-lg">
                            Note: {bookedApt.notes}
                          </p>
                        )}
                      </div>

                      <div className="pt-2 border-t border-slate-200/60 flex flex-wrap items-center gap-1.5">
                        {bookedApt.status === "Pending" && (
                          <button
                            type="button"
                            onClick={() =>
                              handleStatusChange(bookedApt.id, "Confirmed")
                            }
                            className="flex-1 text-xs font-bold bg-teal-600 hover:bg-teal-700 text-white py-1.5 px-2 rounded-lg cursor-pointer"
                          >
                            Confirm
                          </button>
                        )}
                        {bookedApt.status !== "Completed" && (
                          <button
                            type="button"
                            onClick={() =>
                              handleStatusChange(bookedApt.id, "Completed")
                            }
                            className="flex-1 text-xs font-bold bg-white hover:bg-emerald-600 text-emerald-700 hover:text-white border border-emerald-200 py-1.5 px-2 rounded-lg transition-colors cursor-pointer"
                          >
                            Mark Done
                          </button>
                        )}
                        <a
                          href={getSendToPatientWhatsAppUrl(bookedApt)}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={`Send WhatsApp confirmation to ${bookedApt.patientName}`}
                          className="inline-flex items-center justify-center gap-1 text-xs font-bold bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white border border-emerald-200 px-2.5 py-1.5 rounded-lg transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>WhatsApp</span>
                        </a>
                        <button
                          type="button"
                          onClick={() =>
                            handleStatusChange(bookedApt.id, "Cancelled")
                          }
                          title="Free up slot"
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                        >
                          <XCircle className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            /* ALL BOOKINGS TABLE VIEW */
            <div>
              <div className="p-4 border-b border-slate-100 flex justify-end">
                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search patient, ID or treatment..."
                    className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50/80 border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      <th className="py-3.5 px-6">Patient</th>
                      <th className="py-3.5 px-4">Treatment</th>
                      <th className="py-3.5 px-4">Date &amp; Slot</th>
                      <th className="py-3.5 px-4">Booked By</th>
                      <th className="py-3.5 px-4">Status</th>
                      <th className="py-3.5 px-6 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {filteredTableAppointments.length === 0 ? (
                      <tr>
                        <td
                          colSpan={6}
                          className="py-8 text-center text-xs text-slate-500"
                        >
                          No appointments found in Supabase for {selectedBranch}.
                        </td>
                      </tr>
                    ) : (
                      filteredTableAppointments.map((apt) => (
                        <tr key={apt.id} className="hover:bg-slate-50/70">
                          <td className="py-4 px-6">
                            <div className="font-bold text-slate-900">
                              {apt.patientName}
                            </div>
                            <div className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                              <Phone className="w-3 h-3" />
                              <span>{apt.phone}</span>
                              <span className="text-teal-700 font-mono ml-1">
                                ({apt.bookingCode})
                              </span>
                            </div>
                          </td>
                          <td className="py-4 px-4 text-slate-800 font-medium">
                            {apt.treatment}
                          </td>
                          <td className="py-4 px-4 text-xs font-bold text-slate-800">
                            {apt.date} • {apt.timeSlot}
                          </td>
                          <td className="py-4 px-4">
                            <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg">
                              {apt.source}
                            </span>
                          </td>
                          <td className="py-4 px-4">
                            <span
                              className={`inline-block text-[11px] font-bold px-2.5 py-1 rounded-full ${
                                apt.status === "Confirmed"
                                  ? "bg-teal-100 text-teal-800"
                                  : apt.status === "Pending"
                                  ? "bg-amber-100 text-amber-800"
                                  : apt.status === "Completed"
                                  ? "bg-emerald-100 text-emerald-800"
                                  : "bg-rose-100 text-rose-800"
                              }`}
                            >
                              {apt.status}
                            </span>
                          </td>
                          <td className="py-4 px-6 text-right">
                            <div className="inline-flex items-center gap-1.5">
                              {apt.status === "Pending" && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleStatusChange(apt.id, "Confirmed")
                                  }
                                  className="text-xs font-bold bg-teal-50 hover:bg-teal-600 text-teal-700 hover:text-white px-2.5 py-1.5 rounded-lg border border-teal-200 cursor-pointer"
                                >
                                  Confirm
                                </button>
                              )}
                              {apt.status !== "Completed" &&
                                apt.status !== "Cancelled" && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleStatusChange(apt.id, "Completed")
                                    }
                                    className="text-xs font-bold bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white px-2.5 py-1.5 rounded-lg border border-emerald-200 cursor-pointer"
                                  >
                                    Done
                                  </button>
                                )}
                              <a
                                href={getSendToPatientWhatsAppUrl(apt)}
                                target="_blank"
                                rel="noopener noreferrer"
                                title={`Send WhatsApp confirmation to ${apt.patientName}`}
                                className="inline-flex items-center gap-1 text-xs font-bold bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white px-2.5 py-1.5 rounded-lg border border-emerald-200 transition-colors"
                              >
                                <MessageCircle className="w-3.5 h-3.5" />
                                <span>WhatsApp</span>
                              </a>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}