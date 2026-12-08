// app/api/appointments/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET /api/appointments?branch=...&date=...
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const branch = searchParams.get("branch");
    const date = searchParams.get("date");

    const where: Record<string, string> = {};
    if (branch && branch !== "All") where.branch = branch;
    if (date) where.date = date;

    const appointments = await prisma.appointment.findMany({
      where,
      orderBy: [{ date: "asc" }, { createdAt: "desc" }],
    });

    return NextResponse.json({ appointments }, { status: 200 });
  } catch (error) {
    console.error("GET /api/appointments error:", error);
    return NextResponse.json(
      { error: "Failed to load appointments from Supabase." },
      { status: 500 }
    );
  }
}

// POST /api/appointments
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      patientName,
      phone,
      email,
      branch,
      treatment,
      date,
      timeSlot,
      source = "Online Patient",
      status,
      notes,
    } = body;

    if (!patientName || !phone || !branch || !treatment || !date || !timeSlot) {
      return NextResponse.json(
        { error: "Please fill in all required appointment fields." },
        { status: 400 }
      );
    }

    // Server-side double-booking check for the same branch, date & time slot
    const existingSlot = await prisma.appointment.findFirst({
      where: {
        branch,
        date,
        timeSlot,
        status: { not: "Cancelled" },
      },
    });

    if (existingSlot) {
      return NextResponse.json(
        {
          error: `The ${timeSlot} slot at ${branch} on ${date} was just booked. Please pick another time.`,
        },
        { status: 409 }
      );
    }

    const bookingCode = `SDC-${Math.floor(100000 + Math.random() * 900000)}`;
    const defaultStatus =
      status || (source === "Staff / Doctor" ? "Confirmed" : "Pending");

    const appointment = await prisma.appointment.create({
      data: {
        bookingCode,
        patientName: String(patientName).trim(),
        phone: String(phone).trim(),
        email: email ? String(email).trim() : null,
        branch,
        treatment,
        date,
        timeSlot,
        source,
        status: defaultStatus,
        notes: notes ? String(notes).trim() : null,
      },
    });

    return NextResponse.json({ appointment }, { status: 201 });
  } catch (error) {
    console.error("POST /api/appointments error:", error);
    return NextResponse.json(
      { error: "Failed to save appointment." },
      { status: 500 }
    );
  }
}