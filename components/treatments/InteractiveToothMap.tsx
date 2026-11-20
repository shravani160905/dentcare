// components/treatments/InteractiveToothMap.tsx
"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import {
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ArrowRight,
  Rotate3d,
  ShieldAlert,
} from "lucide-react";
import type { DentalConditionType } from "./Tooth3DViewer";

const Tooth3DViewer = dynamic(() => import("./Tooth3DViewer"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[310px] sm:h-[350px] flex items-center justify-center text-teal-300 text-sm animate-pulse">
      Loading 3D Tooth Transformation...
    </div>
  ),
});

interface ToothConditionItem {
  id: DentalConditionType;
  shortTitle: string;
  issueHeadline: string;
  treatmentName: string;
  duration: string;
  beforeSummary: string;
  afterSummary: string;
  symptoms: string[];
  procedureSteps: string[];
}

const dentalConditions: ToothConditionItem[] = [
  {
    id: "cavity",
    shortTitle: "Cavities & Decay",
    issueHeadline: "Dark Cavity & Enamel Decay",
    treatmentName: "Tooth-Colored Composite Fillings",
    duration: "30 mins",
    beforeSummary: "Dark decay eats into the top crown of the tooth, causing sensitivity to sweets and cold water.",
    afterSummary: "Decay is gently removed and sealed with an invisible, natural white filling—restoring full strength.",
    symptoms: [
      "Sharp sensitivity to cold drinks or sweets",
      "Visible dark pit or hole on the tooth",
      "Food getting stuck while chewing",
    ],
    procedureSteps: [
      "Gentle removal of decayed spot",
      "Shade-matched tooth-colored resin bonding",
      "Instant curing & smooth bite polish",
    ],
  },
  {
    id: "pulpitis",
    shortTitle: "Deep Toothache (RCT)",
    issueHeadline: "Deep Nerve Infection (Pulpitis)",
    treatmentName: "Painless Single-Visit Root Canal (RCT)",
    duration: "45 mins",
    beforeSummary: "Untreated decay reaches the inner nerve chamber, causing throbbing pain and swelling.",
    afterSummary: "Infected nerve is cleaned and sealed painlessly, topped with a protective crown to save your natural tooth.",
    symptoms: [
      "Severe, throbbing toothache especially at night",
      "Lingering pain after hot tea or coffee",
      "Tenderness or swelling near the root",
    ],
    procedureSteps: [
      "Complete local numbing for zero pain",
      "Rotary cleaning & disinfection of root canals",
      "Protective ceramic/zirconia crown fitting",
    ],
  },
  {
    id: "plaque",
    shortTitle: "Plaque & Tartar",
    issueHeadline: "Hardened Tartar & Calculus Buildup",
    treatmentName: "Ultrasonic Scaling & Air Polishing",
    duration: "30 mins",
    beforeSummary: "Yellowish plaque hardens along the gum line, dulling your smile and irritating the gums.",
    afterSummary: "Ultrasonic vibrations lift every trace of tartar and stains, leaving teeth smooth, clean, and fresh.",
    symptoms: [
      "Yellow or brown crust near the gum line",
      "Persistent bad breath even after brushing",
      "Rough feeling on the back of teeth",
    ],
    procedureSteps: [
      "Gentle ultrasonic scaling of tartar deposits",
      "Air-polishing to remove tea & coffee stains",
      "Antibacterial rinse & hygiene care",
    ],
  },
  {
    id: "gingivitis",
    shortTitle: "Bleeding Gums",
    issueHeadline: "Swollen & Bleeding Gums (Gingivitis)",
    treatmentName: "Deep Gum Care & Laser Periodontics",
    duration: "30 – 45 mins",
    beforeSummary: "Gums become red, puffy, and bleed easily when brushing due to bacterial buildup under the gum line.",
    afterSummary: "Inflammation heals completely, restoring firm, pink, healthy gums that protect your tooth roots.",
    symptoms: [
      "Gums bleeding while brushing or flossing",
      "Red, tender, or swollen gum pockets",
      "Gums pulling away from the teeth",
    ],
    procedureSteps: [
      "Deep cleaning below the gum margin",
      "Soothing antibacterial gum therapy",
      "Personalized home gum-care routine",
    ],
  },
  {
    id: "whitening",
    shortTitle: "Teeth Whitening",
    issueHeadline: "Yellow & Stained Enamel",
    treatmentName: "Clinical Laser Teeth Whitening",
    duration: "45 mins",
    beforeSummary: "Everyday tea, coffee, spices, and aging leave enamel looking yellow and dull.",
    afterSummary: "Enamel-safe clinical whitening brightens your teeth by multiple shades in a single visit.",
    symptoms: [
      "Yellowish or dull tooth shade in photos",
      "Stubborn stains that brushing cannot remove",
      "Uneven discoloration across front teeth",
    ],
    procedureSteps: [
      "Protective barrier applied over your gums",
      "Enamel-safe whitening gel activation",
      "Desensitizing mineral gloss finish",
    ],
  },
  {
    id: "alignment",
    shortTitle: "Teeth Alignment",
    issueHeadline: "Crooked, Tilted or Gapped Teeth",
    treatmentName: "Clear Aligners & Modern Braces",
    duration: "30 mins",
    beforeSummary: "Tilted or crowded teeth make cleaning difficult and affect your natural smile symmetry.",
    afterSummary: "Gentle, guided alignment moves teeth into an upright, balanced, confident smile.",
    symptoms: [
      "Crooked, overlapping, or tilted teeth",
      "Noticeable gaps between front teeth",
      "Uneven bite pressure while chewing",
    ],
    procedureSteps: [
      "3D digital smile & bite scan",
      "Custom invisible aligner trays or ceramic braces",
      "Regular progress check-ups in Mulund East",
    ],
  },
];

interface InteractiveToothMapProps {
  onBookTreatment: (treatmentName: string) => void;
}

export default function InteractiveToothMap({ onBookTreatment }: InteractiveToothMapProps) {
  const [selectedCondition, setSelectedCondition] = useState<DentalConditionType>("cavity");
  const [isHealed, setIsHealed] = useState<boolean>(false);

  const activeItem =
    dentalConditions.find((c) => c.id === selectedCondition) || dentalConditions[0];

  const handleSelectCondition = (id: DentalConditionType) => {
    setSelectedCondition(id);
    setIsHealed(false); // Start on "Before" so user sees the problem first, then can heal it!
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xl overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        
        {/* LEFT SIDE: Interactive Before -> After 3D Tooth Transformation */}
        <div className="lg:col-span-6 bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 p-6 sm:p-8 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-teal-500/15 rounded-full blur-3xl pointer-events-none" />

          {/* Header & Drag Hint */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-300 bg-teal-500/10 border border-teal-400/20 px-3 py-1 rounded-full">
                <Sparkles className="w-3.5 h-3.5" />
                3D Smile Transformation
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight mt-2">
                See How We Restore Your Tooth
              </h2>
            </div>

            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-300 bg-white/10 px-3 py-1.5 rounded-full">
              <Rotate3d className="w-3.5 h-3.5 text-teal-300" />
              Drag to Rotate
            </span>
          </div>

          {/* Interactive BEFORE vs AFTER Toggle Switch */}
          <div className="relative z-10 mt-4 flex items-center justify-center">
            <div className="inline-flex p-1 rounded-2xl bg-slate-950/80 border border-white/15 shadow-inner">
              <button
                type="button"
                onClick={() => setIsHealed(false)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  !isHealed
                    ? "bg-rose-500 text-white shadow-md"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                <ShieldAlert className="w-4 h-4" />
                <span>Before: {activeItem.shortTitle}</span>
              </button>

              <button
                type="button"
                onClick={() => setIsHealed(true)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  isHealed
                    ? "bg-teal-400 text-slate-950 shadow-md"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                <Sparkles className="w-4 h-4" />
                <span>After Treatment</span>
              </button>
            </div>
          </div>

          {/* 3D Tooth Canvas */}
          <div className="relative z-10">
            <Tooth3DViewer condition={selectedCondition} isHealed={isHealed} />
          </div>

          {/* Live Status Caption Below 3D Tooth */}
          <div
            className={`relative z-10 mb-4 p-3.5 rounded-2xl text-xs sm:text-sm border transition-all ${
              isHealed
                ? "bg-teal-500/15 border-teal-400/40 text-teal-100"
                : "bg-rose-500/15 border-rose-400/30 text-rose-100"
            }`}
          >
            <strong className="uppercase tracking-wider text-[11px] block mb-0.5">
              {isHealed ? "✨ Restored Healthy Tooth:" : "⚠️ What Happens Untreated:"}
            </strong>
            {isHealed ? activeItem.afterSummary : activeItem.beforeSummary}
          </div>

          {/* Problem Selector Pills */}
          <div className="relative z-10 flex flex-wrap gap-2 justify-center pt-2 border-t border-white/10">
            {dentalConditions.map((item) => {
              const isSelected = selectedCondition === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelectCondition(item.id)}
                  className={`text-xs px-3.5 py-1.5 rounded-full font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? "bg-white text-slate-950 shadow-md"
                      : "bg-white/10 text-slate-200 hover:bg-white/20"
                  }`}
                >
                  {item.shortTitle}
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT SIDE: Patient-Friendly Details & Book Appointment */}
        <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between bg-white">
          <div className="space-y-6">
            {/* Top Tag & Duration */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
                Condition: {activeItem.shortTitle}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                <Clock className="w-3.5 h-3.5 text-teal-600" />
                Visit Time: {activeItem.duration}
              </span>
            </div>

            {/* Issue Headline & Recommended Treatment */}
            <div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {activeItem.issueHeadline}
              </h3>
              <div className="mt-3 p-4 rounded-2xl bg-teal-50/80 border border-teal-100 flex items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-semibold text-teal-800 block">
                    Recommended Treatment at Salaskar Dental:
                  </span>
                  <span className="text-base sm:text-lg font-bold text-teal-950">
                    {activeItem.treatmentName}
                  </span>
                </div>
                {!isHealed && (
                  <button
                    type="button"
                    onClick={() => setIsHealed(true)}
                    className="shrink-0 text-xs font-bold bg-teal-600 hover:bg-teal-700 text-white px-3 py-2 rounded-xl shadow-sm cursor-pointer"
                  >
                    Preview Result ✨
                  </button>
                )}
              </div>
            </div>

            {/* Common Symptoms & Procedure Steps */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div className="p-4 rounded-2xl bg-rose-50/60 border border-rose-100 space-y-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-rose-800 flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 text-rose-600" />
                  Signs & Symptoms
                </h4>
                <ul className="space-y-2">
                  {activeItem.symptoms.map((sym, idx) => (
                    <li key={idx} className="text-xs text-slate-700 flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-1.5 shrink-0" />
                      <span>{sym}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-teal-600" />
                  Treatment Steps
                </h4>
                <ul className="space-y-2">
                  {activeItem.procedureSteps.map((step, idx) => (
                    <li key={idx} className="text-xs text-slate-700 flex items-start gap-2">
                      <span className="font-bold text-teal-600">{idx + 1}.</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Book Appointment CTA Footer */}
          <div className="pt-8 mt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <span className="text-xs text-slate-500 block">Available at both Mulund East branches</span>
              <span className="text-sm font-bold text-slate-900">Shreeji Avenue & Sajjan Wadi</span>
            </div>

            <button
              onClick={() => onBookTreatment(activeItem.treatmentName)}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm sm:text-base px-7 py-3.5 rounded-xl shadow-lg hover:shadow-teal-500/25 transition-all transform hover:-translate-y-0.5 cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}