// lib/appointmentsStore.ts

export type AppointmentStatus = "Confirmed" | "Pending" | "Completed" | "Cancelled";
export type BranchName = "Shreeji Avenue" | "Sajjan Wadi";
export type BookingSource = "Online Patient" | "Staff / Doctor";

export interface AppointmentRecord {
  id: string;
  patientName: string;
  phone: string;
  treatment: string;
  branch: BranchName;
  date: string; // Format: YYYY-MM-DD
  timeSlot: string; // e.g., "08:00 PM"
  status: AppointmentStatus;
  source: BookingSource;
  notes?: string;
}

// Helper to get today's and tomorrow's date in YYYY-MM-DD format
export function getRelativeDateString(daysOffset = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// Standard OPD Time Slots for Salaskar Dental Clinic
export const MORNING_SLOTS = [
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "01:00 PM",
];

export const EVENING_SLOTS = [
  "05:00 PM",
  "05:30 PM",
  "06:00 PM",
  "06:30 PM",
  "07:00 PM",
  "07:30 PM",
  "08:00 PM",
  "08:30 PM",
];

export const ALL_TIME_SLOTS = [...MORNING_SLOTS, ...EVENING_SLOTS];

const STORAGE_KEY = "salaskar_dental_appointments_v1";

// Initial sample appointments so the timetable looks realistic immediately
function getInitialSeedData(): AppointmentRecord[] {
  const today = getRelativeDateString(0);
  const tomorrow = getRelativeDateString(1);

  return [
    {
      id: "APT-101",
      patientName: "Aarav Kulkarni",
      phone: "+91 98204 51230",
      treatment: "Single-Visit Root Canal (RCT)",
      branch: "Shreeji Avenue",
      date: today,
      timeSlot: "10:30 AM",
      status: "Confirmed",
      source: "Online Patient",
    },
    {
      id: "APT-102",
      patientName: "Sneha Deshmukh",
      phone: "+91 98192 84710",
      treatment: "Clear Aligners & Braces Consult",
      branch: "Sajjan Wadi",
      date: today,
      timeSlot: "11:30 AM",
      status: "Pending",
      source: "Online Patient",
    },
    {
      id: "APT-103",
      patientName: "Rajeshwar Nair",
      phone: "+91 97690 33412",
      treatment: "Dental Implant Evaluation",
      branch: "Shreeji Avenue",
      date: today,
      timeSlot: "06:00 PM",
      status: "Confirmed",
      source: "Staff / Doctor",
      notes: "Referred directly by Dr. Ramika",
    },
    {
      id: "APT-104",
      patientName: "Priya Joshi",
      phone: "+91 99201 76543",
      treatment: "Ultrasonic Scaling & Polishing",
      branch: "Sajjan Wadi",
      date: today,
      timeSlot: "07:00 PM",
      status: "Pending",
      source: "Online Patient",
    },
    {
      id: "APT-105",
      patientName: "Vikram Patil",
      phone: "+91 98331 20984",
      treatment: "Tooth-Colored Composite Filling",
      branch: "Shreeji Avenue",
      date: tomorrow,
      timeSlot: "11:00 AM",
      status: "Confirmed",
      source: "Online Patient",
    },
  ];
}

// Read all appointments
export function loadAppointments(): AppointmentRecord[] {
  if (typeof window === "undefined") return getInitialSeedData();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seeded = getInitialSeedData();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
      return seeded;
    }
    return JSON.parse(raw) as AppointmentRecord[];
  } catch {
    return getInitialSeedData();
  }
}

// Save updated list and notify open tabs/components
export function saveAppointments(list: AppointmentRecord[]): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  window.dispatchEvent(new Event("appointments-updated"));
}

// Add a new appointment (from Patient Modal OR Staff Dashboard)
export function addAppointment(
  newEntry: Omit<AppointmentRecord, "id">
): AppointmentRecord {
  const current = loadAppointments();
  const created: AppointmentRecord = {
    ...newEntry,
    id: `APT-${Math.floor(100 + Math.random() * 900)}`,
  };
  saveAppointments([created, ...current]);
  return created;
}

// Update status (Confirmed, Completed, Cancelled)
export function updateAppointmentStatus(
  id: string,
  status: AppointmentStatus
): void {
  const current = loadAppointments();
  const updated = current.map((item) =>
    item.id === id ? { ...item, status } : item
  );
  saveAppointments(updated);
}

// Check which time slots are already booked for a given branch & date
export function getBookedSlotsForBranchAndDate(
  branch: BranchName,
  date: string
): string[] {
  const current = loadAppointments();
  return current
    .filter(
      (apt) =>
        apt.branch === branch &&
        apt.date === date &&
        apt.status !== "Cancelled"
    )
    .map((apt) => apt.timeSlot);
}