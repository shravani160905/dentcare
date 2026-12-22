// lib/whatsapp.ts

export interface WhatsAppBookingDetails {
  bookingCode: string;
  patientName: string;
  phone: string;
  branch: string;
  treatment: string;
  date: string;
  timeSlot: string;
}

const BRANCH_META: Record<string, { address: string; clinicPhone: string }> = {
  "Shreeji Avenue": {
    address:
      "Shop no. 6, Shreeji Avenue-1, Mahatma Phule Road, Mulund (E), Mumbai 400081",
    clinicPhone: "917021036478",
  },
  "Sajjan Wadi": {
    address:
      "Shop no. 1, Shopper's Paradise Co-op. Premises Society, Chaphekar Bandhu Marg, Next to ITI Gate, Mulund (E), Mumbai 400081",
    clinicPhone: "919372891600",
  },
};

/**
 * Strips spaces/symbols from an Indian mobile number and ensures the 91 country code.
 */
export function formatIndianWhatsAppNumber(phone: string): string {
  const digits = (phone || "").replace(/\D/g, "");
  if (digits.startsWith("91") && digits.length === 12) return digits;
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

/**
 * Builds the formatted WhatsApp confirmation message with branch name, date, and time.
 */
export function buildPatientConfirmationMessage(
  details: WhatsAppBookingDetails
): string {
  const branchInfo = BRANCH_META[details.branch] || {
    address: `${details.branch}, Mulund (E), Mumbai 400081`,
    clinicPhone: "919372891600",
  };

  return [
    `*Dr. Salaskar's Dental Clinic — Appointment Confirmation* 🦷`,
    ``,
    `Hello *${details.patientName}*, your dental appointment is booked!`,
    ``,
    `• *Booking ID:* ${details.bookingCode}`,
    `• *Branch:* ${details.branch} (Mulund East)`,
    `• *Date:* ${details.date}`,
    `• *Time Slot:* ${details.timeSlot}`,
    `• *Treatment:* ${details.treatment}`,
    `• *Address:* ${branchInfo.address}`,
    ``,
    `Please arrive 10 minutes before your slot. For any queries, call +${branchInfo.clinicPhone.slice(0, 2)} ${branchInfo.clinicPhone.slice(2)}.`,
  ].join("\n");
}

/**
 * Direct link for Staff/Reception to send the confirmation to the PATIENT'S phone number.
 */
export function getSendToPatientWhatsAppUrl(
  details: WhatsAppBookingDetails
): string {
  const patientNumber = formatIndianWhatsAppNumber(details.phone);
  const text = buildPatientConfirmationMessage(details);
  return `https://wa.me/${patientNumber}?text=${encodeURIComponent(text)}`;
}

/**
 * Direct link for the Patient to send/save their booking receipt via the CLINIC'S WhatsApp.
 */
export function getSendToClinicWhatsAppUrl(
  details: WhatsAppBookingDetails
): string {
  const branchInfo = BRANCH_META[details.branch] || {
    clinicPhone: "919372891600",
  };
  const text = buildPatientConfirmationMessage(details);
  return `https://wa.me/${branchInfo.clinicPhone}?text=${encodeURIComponent(text)}`;
}