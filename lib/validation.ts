// lib/validation.ts

export interface AppointmentInput {
  patientName: string;
  phone: string;
  branch: string;
  treatment: string;
  date: string;
  timeSlot: string;
  notes?: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: {
    patientName?: string;
    phone?: string;
    branch?: string;
    treatment?: string;
    date?: string;
    timeSlot?: string;
    notes?: string;
  };
  sanitized?: {
    patientName: string;
    phone: string;
    branch: string;
    treatment: string;
    date: string;
    timeSlot: string;
    notes?: string;
  };
}

const VALID_BRANCHES = ["Shreeji Avenue", "Sajjan Wadi"];

/**
 * Converts a 12-hour slot string like "08:30 PM" into minutes since midnight (e.g. 1230).
 */
export function parseSlotToMinutes(slot: string): number | null {
  const match = slot.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return null;

  let hours = parseInt(match[1], 10);
  const minutes = parseInt(match[2], 10);
  const period = match[3].toUpperCase();

  if (period === "PM" && hours !== 12) hours += 12;
  if (period === "AM" && hours === 12) hours = 0;

  return hours * 60 + minutes;
}

/**
 * Returns local YYYY-MM-DD string for today + offsetDays.
 */
export function getLocalDateString(offsetDays = 0, now: Date = new Date()): string {
  const d = new Date(now);
  d.setDate(d.getDate() + offsetDays);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Returns true if the given date (YYYY-MM-DD) and timeSlot ("08:00 PM") have already passed.
 */
export function isSlotInPast(
  dateStr: string,
  slot: string,
  now: Date = new Date()
): boolean {
  const todayStr = getLocalDateString(0, now);
  if (dateStr < todayStr) return true;
  if (dateStr > todayStr) return false;

  const slotMinutes = parseSlotToMinutes(slot);
  if (slotMinutes === null) return false;

  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  return slotMinutes <= currentMinutes;
}

export function validateAppointmentForm(
  input: AppointmentInput,
  options: { allowPastDate?: boolean } = {}
): ValidationResult {
  const errors: ValidationResult["errors"] = {};

  // 1. Patient Full Name Validation
  const cleanName = (input.patientName || "").trim().replace(/\s+/g, " ");
  if (!cleanName) {
    errors.patientName = "Patient full name is required.";
  } else if (cleanName.length < 3) {
    errors.patientName = "Name must be at least 3 characters long.";
  } else if (cleanName.length > 60) {
    errors.patientName = "Name cannot exceed 60 characters.";
  } else if (!/^[a-zA-Z\s.'-]+$/.test(cleanName)) {
    errors.patientName =
      "Name can only contain letters, spaces, dots, or hyphens.";
  }

  // 2. Indian Mobile Number Validation
  const rawDigits = (input.phone || "").replace(/[\s\-()+]/g, "");
  const normalizedPhone = rawDigits.replace(/^(91|0)/, "");
  if (!rawDigits) {
    errors.phone = "Mobile number is required.";
  } else if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
    errors.phone =
      "Enter a valid 10-digit Indian mobile number (starting with 6, 7, 8, or 9).";
  }

  // 3. Branch Validation
  const cleanBranch = (input.branch || "").trim();
  if (!VALID_BRANCHES.includes(cleanBranch)) {
    errors.branch = "Please select a valid Mulund East clinic branch.";
  }

  // 4. Treatment Validation
  const cleanTreatment = (input.treatment || "").trim();
  if (!cleanTreatment || cleanTreatment.length < 3) {
    errors.treatment = "Please select a dental treatment or consultation.";
  }

  // 5. Date Validation
  const cleanDate = (input.date || "").trim();
  if (!cleanDate || !/^\d{4}-\d{2}-\d{2}$/.test(cleanDate)) {
    errors.date = "Please choose a valid appointment date.";
  } else if (!options.allowPastDate) {
    const todayStr = getLocalDateString(0);
    if (cleanDate < todayStr) {
      errors.date = "Appointment date cannot be in the past.";
    }
  }

  // 6. Time Slot & Real-Time Expiry Validation
  const cleanSlot = (input.timeSlot || "").trim();
  if (!cleanSlot) {
    errors.timeSlot = "Please select an available time slot.";
  } else if (!options.allowPastDate && cleanDate && isSlotInPast(cleanDate, cleanSlot)) {
    errors.timeSlot = `The ${cleanSlot} slot for today has already passed. Please pick an upcoming slot or tomorrow's date.`;
  }

  // 7. Optional Notes Length Validation
  const cleanNotes = (input.notes || "").trim();
  if (cleanNotes.length > 250) {
    errors.notes = "Notes must be under 250 characters.";
  }

  const isValid = Object.keys(errors).length === 0;

  return {
    isValid,
    errors,
    ...(isValid && {
      sanitized: {
        patientName: cleanName,
        phone: `+91 ${normalizedPhone.slice(0, 5)} ${normalizedPhone.slice(5)}`,
        branch: cleanBranch,
        treatment: cleanTreatment,
        date: cleanDate,
        timeSlot: cleanSlot,
        notes: cleanNotes || undefined,
      },
    }),
  };
}