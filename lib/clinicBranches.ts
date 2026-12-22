// lib/clinicBranches.ts
import { BranchName } from "./appointmentsStore";

export interface ClinicBranchInfo {
  id: "shreeji-avenue" | "sajjan-wadi";
  name: BranchName;
  shortTitle: string;
  badge: string;
  shopAddress: string;
  landmark: string;
  cityPin: string;
  phoneDisplay: string;
  phoneRaw: string;
  whatsappRaw: string;
  email: string;
  morningHours: string;
  eveningHours: string;
  sundayNote: string;
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  /**
   * Once you grab each branch's Google Business Profile Review link
   * (e.g., https://g.page/r/<YOUR_ID>/review), paste it here for QR generation!
   */
  googleReviewUrl: string;
}

export const CLINIC_BRANCHES: ClinicBranchInfo[] = [
  {
    id: "shreeji-avenue",
    name: "Shreeji Avenue",
    shortTitle: "Shreeji Avenue-1 Clinic",
    badge: "Branch 01 • Mahatma Phule Road",
    shopAddress:
      "Shop no. 6, Shreeji Avenue-1, Mahatma Phule Road, Mulund (E)",
    landmark: "Mahatma Phule Road, Near Mulund East Station",
    cityPin: "Mumbai 400081",
    phoneDisplay: "+91 70210 36478",
    phoneRaw: "+917021036478",
    whatsappRaw: "917021036478",
    email: "drsalaskardentalclinic@gmail.com",
    morningHours: "10:00 AM – 01:00 PM",
    eveningHours: "06:00 PM – 09:00 PM",
    sundayNote: "Sunday by Appointment",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Dr+Salaskars+Dental+Clinic+Shop+no+6+Shreeji+Avenue+1+Mahatma+Phule+Road+Mulund+East+Mumbai+400081",
    googleMapsEmbedUrl:
      "https://maps.google.com/maps?q=Shreeji%20Avenue%20Mahatma%20Phule%20Road%20Mulund%20East%20Mumbai%20400081&t=&z=16&ie=UTF8&iwloc=&output=embed",
    googleReviewUrl:
      "https://www.google.com/search?q=Dr+Salaskar%27s+Dental+Clinic+Shreeji+Avenue+Mulund+East+reviews",
  },
  {
    id: "sajjan-wadi",
    name: "Sajjan Wadi",
    shortTitle: "Sajjan Wadi (Shopper's Paradise) Clinic",
    badge: "Branch 02 • Next to ITI Gate",
    shopAddress:
      "Shop no. 1, Shopper's Paradise Co-op. Premises Society, Chaphekar Bandhu Marg, Next to ITI Gate, Mulund (E)",
    landmark: "Next to ITI Gate, Chaphekar Bandhu Marg",
    cityPin: "Mumbai 400081",
    phoneDisplay: "+91 93728 91600",
    phoneRaw: "+919372891600",
    whatsappRaw: "919372891600",
    email: "drsalaskardentalclinic@gmail.com",
    morningHours: "10:00 AM – 01:00 PM",
    eveningHours: "06:00 PM – 09:00 PM",
    sundayNote: "Sunday by Appointment",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Dr+Salaskars+Dental+Clinic+Shoppers+Paradise+Chaphekar+Bandhu+Marg+Next+to+ITI+Gate+Mulund+East+Mumbai+400081",
    googleMapsEmbedUrl:
      "https://maps.google.com/maps?q=Shoppers%20Paradise%20Chaphekar%20Bandhu%20Marg%20ITI%20Gate%20Mulund%20East%20Mumbai%20400081&t=&z=16&ie=UTF8&iwloc=&output=embed",
    googleReviewUrl:
      "https://www.google.com/search?q=Dr+Salaskar%27s+Dental+Clinic+Chaphekar+Bandhu+Marg+Mulund+East+reviews",
  },
];