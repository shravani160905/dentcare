// app/api/feedback/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const branch = searchParams.get("branch");

    const feedbacks = await prisma.feedback.findMany({
      where: {
        isApproved: true,
        ...(branch && branch !== "All" ? { branch } : {}),
      },
      orderBy: { createdAt: "desc" },
      take: 30,
    });

    return NextResponse.json({ feedbacks }, { status: 200 });
  } catch (error) {
    console.error("GET /api/feedback error:", error);
    return NextResponse.json(
      { error: "Failed to load patient feedback." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const patientName = String(body.patientName || "").trim();
    const branch = String(body.branch || "").trim();
    const treatment = String(body.treatment || "General Dental Consultation").trim();
    const rating = Number(body.rating || 5);
    const comment = String(body.comment || "").trim();

    if (patientName.length < 2) {
      return NextResponse.json(
        { error: "Please enter your name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (!["Shreeji Avenue", "Sajjan Wadi"].includes(branch)) {
      return NextResponse.json(
        { error: "Please select a valid Mulund East branch." },
        { status: 400 }
      );
    }

    if (rating < 1 || rating > 5) {
      return NextResponse.json(
        { error: "Rating must be between 1 and 5 stars." },
        { status: 400 }
      );
    }

    if (comment.length < 5) {
      return NextResponse.json(
        { error: "Please write a brief feedback message (at least 5 characters)." },
        { status: 400 }
      );
    }

    const feedback = await prisma.feedback.create({
      data: {
        patientName,
        branch,
        treatment,
        rating,
        comment,
        isApproved: true,
      },
    });

    return NextResponse.json({ feedback }, { status: 201 });
  } catch (error) {
    console.error("POST /api/feedback error:", error);
    return NextResponse.json(
      { error: "Could not save feedback right now." },
      { status: 500 }
    );
  }
}