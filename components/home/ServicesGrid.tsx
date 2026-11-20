// components/home/ServicesGrid.tsx
"use client";

import { Sparkles, Clock, CheckCircle2, ArrowRight } from "lucide-react";

interface ServicesGridProps {
  onSelectService: (serviceName: string) => void;
}

const services = [
  {
    id: "whitening",
    title: "Teeth Whitening & Smile Brightening",
    description: "Safe, enamel-friendly laser and clinical whitening to remove stubborn yellow stains and brighten your smile by several shades.",
    duration: "45 min",
    isPopular: true,
    features: ["Instant Shade Brightening", "Enamel-Safe Formula", "Zero Sensitivity Gel"],
  },
  {
    id: "alignment",
    title: "Teeth Alignment (Braces & Aligners)",
    description: "Virtually invisible clear aligners and modern ceramic/metal braces to straighten crooked, crowded, or gapped teeth.",
    duration: "30 min",
    isPopular: true,
    features: ["Invisible Clear Aligners", "Ceramic & Metal Braces", "Teen & Adult Smile Correction"],
  },
  {
    id: "rct",
    title: "Painless Root Canal Treatment (RCT)",
    description: "Single-visit rotary root canal therapy to save severely infected or aching teeth with precision and comfort.",
    duration: "45 min",
    isPopular: true,
    features: ["Single-Visit Option", "Painless Local Anesthesia", "Digital Apex Precision"],
  },
  {
    id: "implants",
    title: "Permanent Dental Implants",
    description: "Biocompatible titanium tooth implants that look, feel, and function just like natural teeth for missing tooth gaps.",
    duration: "60 min",
    isPopular: false,
    features: ["Lifetime Durability", "Natural Porcelain Crown", "Single & Full Arch Implants"],
  },
  {
    id: "cleaning",
    title: "Scaling & Ultrasonic Teeth Cleaning",
    description: "Deep ultrasonic scaling and air-polishing to remove hardened plaque, tartar, and bleeding gum inflammation.",
    duration: "30 min",
    isPopular: true,
    features: ["Ultrasonic Tartar Removal", "Stain Air-Polishing", "Healthy Gum Care"],
  },
  {
    id: "crowns",
    title: "Zirconia Crowns & Bridges",
    description: "Custom-crafted, metal-free Zirconia and ceramic caps to protect weakened teeth or bridge missing tooth spaces.",
    duration: "30 min",
    isPopular: false,
    features: ["Natural Tooth Shade", "High-Strength Zirconia", "Precision Digital Fit"],
  },
  {
    id: "fillings",
    title: "Tooth-Colored Composite Fillings",
    description: "Invisible, mercury-free composite restorations to repair cavities, chipped edges, and enamel wear seamlessly.",
    duration: "30 min",
    isPopular: false,
    features: ["Exact Shade Matching", "Single-Appointment Fix", "Mercury-Free Material"],
  },
  {
    id: "wisdom",
    title: "Wisdom Tooth & Gentle Extractions",
    description: "Safe, minimally invasive removal of painful or impacted wisdom teeth with quick healing and gentle post-care.",
    duration: "45 min",
    isPopular: false,
    features: ["Painless Numbing", "Minimally Invasive", "Fast Recovery Guidance"],
  },
  {
    id: "pediatric",
    title: "Kids Dentistry & Fluoride Care",
    description: "Gentle dental check-ups, cavity-preventing fluoride treatments, and pit-and-fissure sealants for growing smiles.",
    duration: "25 min",
    isPopular: false,
    features: ["Child-Friendly Care", "Cavity Prevention Sealants", "Fluoride Protection"],
  },
];

export default function ServicesGrid({ onSelectService }: ServicesGridProps) {
  return (
    <section id="services" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 bg-teal-50 text-teal-700 text-xs font-bold px-3 py-1 rounded-full border border-teal-100">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Complete Dental Care Catalog</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            All Treatments at Salaskar Dental
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Explore our complete range of preventive, cosmetic, and restorative dental treatments available at both Shreeji Avenue & Sajjan Wadi branches.
          </p>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="group relative rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between border bg-white border-slate-200/80 hover:border-teal-300 shadow-sm hover:shadow-xl"
            >
              <div className="space-y-4">
                {/* Badges */}
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    {service.duration}
                  </span>
                  {service.isPopular && (
                    <span className="bg-teal-100 text-teal-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                      Popular Choice
                    </span>
                  )}
                </div>

                {/* Service Title & Description */}
                <div>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-teal-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Feature Bullet List */}
                <ul className="space-y-2 pt-2 border-t border-slate-100">
                  {service.features.map((feat, index) => (
                    <li key={index} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-teal-500 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card Action Button */}
              <div className="pt-6 mt-4">
                <button
                  onClick={() => onSelectService(service.title)}
                  className="w-full flex items-center justify-center gap-2 text-sm font-bold py-3 rounded-xl transition-all bg-slate-100 hover:bg-teal-600 text-slate-800 hover:text-white cursor-pointer"
                >
                  <span>Book Appointment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}