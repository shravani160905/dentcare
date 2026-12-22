// components/feedback/FeedbackAndQRSection.tsx
"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { QRCodeCanvas } from "qrcode.react";
import {
  Star,
  
  QrCode,
  Download,
  ExternalLink,
  MessageSquarePlus,
  CheckCircle2,
  MapPin,
  Sparkles,
} from "lucide-react";
import { BranchName } from "@/lib/appointmentsStore";
import { BRANCH_REVIEW_CONFIGS } from "@/lib/reviewsConfig";

interface FeedbackItem {
  id: string;
  patientName: string;
  branch: BranchName;
  treatment: string;
  rating: number;
  comment: string;
  createdAt: string;
}

const TREATMENT_LIST = [
  "General Dental Checkup",
  "Single-Visit Root Canal (RCT)",
  "Dental Implants",
  "Clear Aligners & Braces",
  "Teeth Whitening & Smile Design",
  "Ultrasonic Scaling & Polishing",
  "Tooth-Colored Filling / Crown",
  "Pediatric Dental Care",
];

export default function FeedbackAndQRSection() {
  const [activeQRBranch, setActiveQRBranch] =
    useState<BranchName>("Shreeji Avenue");
  const [filterBranch, setFilterBranch] = useState<"All" | BranchName>("All");

  // Feedback form states
  const [patientName, setPatientName] = useState("");
  const [branch, setBranch] = useState<BranchName>("Shreeji Avenue");
  const [treatment, setTreatment] = useState(TREATMENT_LIST[0]);
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submittedBranch, setSubmittedBranch] = useState<BranchName | null>(
    null
  );

  // Live reviews list from Supabase
  const [feedbacks, setFeedbacks] = useState<FeedbackItem[]>([]);
  const [loadingReviews, setLoadingReviews] = useState(true);

  const qrContainerRef = useRef<HTMLDivElement>(null);

  const loadFeedbacks = useCallback(async () => {
    setLoadingReviews(true);
    try {
      const res = await fetch(
        `/api/feedback?branch=${encodeURIComponent(filterBranch)}`
      );
      const data = await res.json();
      if (res.ok && Array.isArray(data.feedbacks)) {
        setFeedbacks(data.feedbacks);
      }
    } catch (err) {
      console.error("Error fetching feedbacks:", err);
    } finally {
      setLoadingReviews(false);
    }
  }, [filterBranch]);

  useEffect(() => {
    loadFeedbacks();
  }, [loadFeedbacks]);

  // Download QR Code as crisp PNG for reception desk printing
  const handleDownloadQR = (branchKey: BranchName) => {
    const canvas = qrContainerRef.current?.querySelector("canvas");
    if (!canvas) return;
    const pngUrl = canvas.toDataURL("image/png");
    const downloadLink = document.createElement("a");
    downloadLink.href = pngUrl;
    downloadLink.download = `Dr-Salaskar-Google-Review-QR-${branchKey.replace(
      /\s+/g,
      "-"
    )}.png`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientName,
          branch,
          treatment,
          rating,
          comment,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Could not submit feedback.");
        return;
      }

      setSubmittedBranch(branch);
      setPatientName("");
      setComment("");
      setRating(5);
      await loadFeedbacks();
    } catch {
      setErrorMsg("Network error while saving your review.");
    } finally {
      setSubmitting(false);
    }
  };

  const currentQRConfig = BRANCH_REVIEW_CONFIGS[activeQRBranch];

  return (
    <section
      id="reviews"
      className="py-16 lg:py-24 bg-gradient-to-b from-white to-slate-50 border-t border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3.5 py-1.5 rounded-full border border-teal-100">
            <Sparkles className="w-3.5 h-3.5" />
            Patient Stories &amp; Google Reviews
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Share Your Smile Experience
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Scan the QR code for your Mulund East branch to leave a direct
            5-star Google Review, or share your clinic feedback below.
          </p>
        </div>

        {/* TOP GRID: Dual-Branch QR Standee + In-App Feedback Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT (5 Cols): Direct Google Review QR Code Generator */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-lg space-y-6">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
                <QrCode className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-slate-900">
                  Scan for Google Review
                </h3>
                <p className="text-xs text-slate-500">
                  Select clinic branch to scan or download desk QR
                </p>
              </div>
            </div>

            {/* Branch Switcher Tabs */}
            <div className="grid grid-cols-2 gap-2 p-1.5 bg-slate-100 rounded-2xl">
              {(["Sajjan Wadi", "Shreeji Avenue"] as BranchName[]).map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setActiveQRBranch(b)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeQRBranch === b
                      ? "bg-teal-600 text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>

            {/* Printable QR Card */}
            <div
              ref={qrContainerRef}
              className="bg-gradient-to-b from-teal-50/70 to-white border-2 border-dashed border-teal-200 rounded-3xl p-6 text-center space-y-4"
            >
              <div className="space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
                  {currentQRConfig.shortLabel}
                </span>
                <p className="text-base font-extrabold text-slate-900">
                  Dr. Salaskar’s Dental Clinic
                </p>
              </div>

              <div className="inline-flex p-4 bg-white rounded-2xl shadow-md border border-slate-100">
                <QRCodeCanvas
                  value={currentQRConfig.googleReviewUrl}
                  size={190}
                  bgColor="#ffffff"
                  fgColor="#0f172a"
                  level="H"
                  includeMargin={false}
                />
              </div>

              <div className="flex justify-center gap-1 text-amber-400">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>

              <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
                {currentQRConfig.address}
              </p>
            </div>

            {/* Action Buttons: Download PNG & Direct Open */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleDownloadQR(activeQRBranch)}
                className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-3 px-4 rounded-xl transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download QR PNG</span>
              </button>

              <a
                href={currentQRConfig.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs py-3 px-4 rounded-xl transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Rate on Google Now</span>
              </a>
            </div>
          </div>

          {/* RIGHT (7 Cols): In-App Patient Feedback Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-lg">
            {submittedBranch ? (
              <div className="py-10 text-center space-y-5">
                <div className="w-16 h-16 rounded-full bg-teal-50 border-2 border-teal-500 text-teal-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-2xl font-extrabold text-slate-900">
                    Thank You for Your Feedback!
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    Your review for <strong>{submittedBranch}</strong> has been
                    saved. Would you also like to post it on our official Google
                    page?
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                  <a
                    href={BRANCH_REVIEW_CONFIGS[submittedBranch].googleReviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-md"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Post on {submittedBranch} Google Review</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmittedBranch(null)}
                    className="w-full sm:w-auto bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm px-6 py-3.5 rounded-xl cursor-pointer"
                  >
                    Write Another Review
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
                    <MessageSquarePlus className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900">
                      Leave Clinic Feedback
                    </h3>
                    <p className="text-xs text-slate-500">
                      Helps Dr. Ramika &amp; team serve Mulund East families
                      better
                    </p>
                  </div>
                </div>

                {errorMsg && (
                  <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
                    {errorMsg}
                  </div>
                )}

                {/* Star Rating Selector */}
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block mb-2">
                    1. Your Overall Rating *
                  </label>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => {
                      const active = (hoverRating || rating) >= star;
                      return (
                        <button
                          key={star}
                          type="button"
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                          onClick={() => setRating(star)}
                          className="p-1 transition-transform hover:scale-110 cursor-pointer"
                          aria-label={`Rate ${star} stars`}
                        >
                          <Star
                            className={`w-7 h-7 ${
                              active
                                ? "text-amber-400 fill-amber-400"
                                : "text-slate-300"
                            }`}
                          />
                        </button>
                      );
                    })}
                    <span className="text-xs font-bold text-slate-600 ml-2">
                      {rating}.0 / 5.0
                    </span>
                  </div>
                </div>

                {/* Name & Branch */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block mb-1.5">
                      2. Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={60}
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder="e.g., Sneha Deshmukh"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block mb-1.5">
                      3. Branch Visited *
                    </label>
                    <select
                      value={branch}
                      onChange={(e) => setBranch(e.target.value as BranchName)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                    >
                      <option value="Shreeji Avenue">
                        Shreeji Avenue (Mulund East)
                      </option>
                      <option value="Sajjan Wadi">
                        Sajjan Wadi (Mulund East)
                      </option>
                    </select>
                  </div>
                </div>

                {/* Treatment */}
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block mb-1.5">
                    4. Treatment Taken
                  </label>
                  <select
                    value={treatment}
                    onChange={(e) => setTreatment(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                  >
                    {TREATMENT_LIST.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Comment */}
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block mb-1.5">
                    5. Your Feedback *
                  </label>
                  <textarea
                    rows={3}
                    required
                    maxLength={400}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Share your experience with Dr. Ramika and the clinic staff..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white font-bold text-sm py-3.5 rounded-xl shadow-md transition-all cursor-pointer"
                >
                  {submitting ? "Saving Feedback..." : "Submit Review"}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* BOTTOM SECTION: Verified Patient Reviews Wall (Filtered by Branch) */}
        <div className="space-y-6 pt-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h3 className="text-xl font-extrabold text-slate-900">
              Recent Patient Reviews
            </h3>

            <div className="flex flex-wrap items-center gap-2">
              {(["All", "Shreeji Avenue", "Sajjan Wadi"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilterBranch(tab)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                    filterBranch === tab
                      ? "bg-teal-600 text-white"
                      : "bg-white text-slate-600 border border-slate-200 hover:border-teal-300"
                  }`}
                >
                  {tab === "All" ? "All Branches" : tab}
                </button>
              ))}
            </div>
          </div>

          {loadingReviews ? (
            <p className="text-sm text-slate-500">Loading patient reviews...</p>
          ) : feedbacks.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 border border-slate-200/80 text-center text-sm text-slate-500">
              No website reviews yet for this filter. Be the first to share your
              experience above!
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {feedbacks.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex gap-0.5 text-amber-400">
                        {[...Array(item.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-amber-400" />
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full">
                        <MapPin className="w-3 h-3" />
                        {item.branch}
                      </span>
                    </div>

                    <p className="text-sm text-slate-700 leading-relaxed">
                      “{item.comment}”
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-900">
                      {item.patientName}
                    </span>
                    <span className="text-slate-500">{item.treatment}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}