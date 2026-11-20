// prisma/seed.ts
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database for Salaskar Dental Clinic...");

  // 1. Create Mulund East Branches
  const shreejiBranch = await prisma.branch.upsert({
    where: { slug: "shreeji-avenue" },
    update: {},
    create: {
      name: "Salaskar Dental Clinic - Shreeji Avenue",
      slug: "shreeji-avenue",
      address: "Shreeji Avenue, Mahatma Phule Road, Mulund East, Mumbai, Maharashtra 400081",
      landmark: "Near Railway Station",
      phone: "+91 98200 00000",
      googleMapUrl: "https://maps.google.com/?q=Salaskar+Dental+Clinic+Shreeji+Avenue+Mulund+East",
      opdTimings: "Mon - Sat: 10:00 AM - 1:30 PM, 5:00 PM - 9:00 PM",
    },
  });

  const sajjanBranch = await prisma.branch.upsert({
    where: { slug: "sajjan-wadi" },
    update: {},
    create: {
      name: "Salaskar Dental Clinic - Sajjan Wadi",
      slug: "sajjan-wadi",
      address: "Shop No. 4, Sajjan Wadi, Near ITI Gate, Chafekar Bandhu Marg, Mulund East, Mumbai 400081",
      landmark: "Next to ITI Gate",
      phone: "+91 98200 11111",
      googleMapUrl: "https://maps.google.com/?q=Salaskar+Dental+Clinic+Sajjan+Wadi+Mulund+East",
      opdTimings: "Mon - Sat: 10:30 AM - 2:00 PM, 5:30 PM - 9:30 PM",
    },
  });

  // 2. Create Doctors
  await prisma.doctor.upsert({
    where: { id: "doc-salaskar-1" },
    update: {},
    create: {
      id: "doc-salaskar-1",
      name: "Dr. Salaskar",
      qualification: "BDS, MDS (Orthodontics)",
      specialty: "Dental Surgeon & Orthodontist",
      branchId: shreejiBranch.id,
    },
  });

  // 3. Create Services / Dental Treatments
  const services = [
    { title: "Free First Consultation", description: "Comprehensive check-up, options and cost estimate explained in plain words. Fee: Free.", durationMin: 20, isPopular: true },
    { title: "Root Canal Treatment (RCT)", description: "Painless single-visit root canal procedure with advanced apex locators.", durationMin: 45, isPopular: true },
    { title: "Orthodontics (Braces & Aligners)", description: "Invisible aligners and metal/ceramic braces for perfect smile alignment.", durationMin: 30, isPopular: true },
    { title: "Dental Implants", description: "Permanent natural-looking tooth replacement solutions.", durationMin: 60, isPopular: false },
    { title: "Scaling & Teeth Cleaning", description: "Ultrasonic cleaning and polishing for healthier gums and stain removal.", durationMin: 30, isPopular: true },
    { title: "Tooth Extraction & Fillings", description: "Safe wisdom tooth removal and tooth-colored composite fillings.", durationMin: 30, isPopular: false },
  ];

  for (const service of services) {
    const existing = await prisma.service.findFirst({ where: { title: service.title } });
    if (!existing) {
      await prisma.service.create({ data: service });
    }
  }

  console.log("Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });