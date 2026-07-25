// Seed script: fills a fresh, empty database with a starter admin account and
// some sample content, so the site looks alive on first run. Run it with
// `npm run db:seed`.
//
// It's "idempotent" — safe to run more than once. Each step checks if data
// already exists and skips it, so it never duplicates rows or overwrites your
// edits (including the admin password).
import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

// Create the first admin account from the ADMIN_* env variables.
async function seedAdmin() {
  const name = process.env.ADMIN_NAME ?? "Society Administrator";
  const email = process.env.ADMIN_EMAIL ?? "admin@example.com";
  const password = process.env.ADMIN_PASSWORD;

  if (!password) {
    throw new Error("ADMIN_PASSWORD must be set before seeding.");
  }

  // If this admin already exists, leave it alone (don't reset the password!).
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    console.log(`Admin user ${email} already exists, skipping.`);
    return;
  }

  // Store only the hashed password, never the plain text.
  const passwordHash = await bcrypt.hash(password, 10);
  await prisma.user.create({
    data: { name, email, passwordHash, role: Role.ADMIN },
  });
  console.log(`Created admin user ${email}.`);
}

// Create the single home-content row (only if one doesn't exist yet).
async function seedHomeContent() {
  const existing = await prisma.homeContent.findFirst();
  if (existing) {
    console.log("Home content already exists, skipping.");
    return;
  }

  await prisma.homeContent.create({
    data: {
      clubName: "University Dirt Bike Society",
      heroTitle: "Ride Trails. Build Skills. Join the Society.",
      heroSubtitle:
        "Motocross, enduro, endurocross, and trail riding for university students of every experience level.",
      heroImageUrl: "/images/hero-image.png",
      introductionTitle: "Who We Are",
      introductionText:
        "The University Dirt Bike Society brings together students who love riding, wrenching, and getting outdoors together. Dirt bikes, ATVs, and quads are all welcome. Whether you've raced motocross for years or just want to try trail riding for the first time, there's a spot for you here.",
      missionTitle: "Our Mission",
      missionText:
        "We exist to make off-road riding accessible, social, and safe for university students, through group rides, skills clinics, and shared gear knowledge.",
      membershipText:
        "There are no dues and no sign-up. Membership is completely free and open to every currently enrolled student. Just show up to a ride or meeting and you are part of the society. Dirt bikes and ATVs are both welcome, whatever you ride.",
      contactText:
        "We meet every two weeks on Saturday at 6:00 PM in the Student Rec Center, Room 118. Dates can change, so always check the announcements page on our website or our Discord server for the latest schedule. Discord is also the best way to reach us.",
      ridingSpots: [
        {
          name: "KTM World",
          location: "1501 Culp Lake Rd, Cedartown, GA 30125",
          url: "https://www.google.com/maps/search/?api=1&query=KTM+World%2C+1501+Culp+Lake+Rd%2C+Cedartown%2C+GA+30125",
        },
        {
          name: "Monster Mountain MX Park",
          location: "3170 Burt Mill Rd, Tallassee, AL 36078",
          url: "https://www.google.com/maps/search/?api=1&query=Monster+Mountain+MX+Park%2C+3170+Burt+Mill+Rd%2C+Tallassee%2C+AL+36078",
        },
        {
          name: "HorsePower Park",
          location: "2900 Race Track St, Morganton, NC 28655",
          url: "https://www.google.com/maps/search/?api=1&query=HorsePower+Park%2C+2900+Race+Track+St%2C+Morganton%2C+NC+28655",
        },
        {
          name: "Durhamtown",
          location: "2350 Randolph Church Rd #2016, Union Point, GA 30669",
          url: "https://www.google.com/maps/search/?api=1&query=Durhamtown%2C+2350+Randolph+Church+Rd+%232016%2C+Union+Point%2C+GA+30669",
        },
      ],
    },
  });
  console.log("Created home content.");
}

async function seedGallery() {
  const count = await prisma.galleryImage.count();
  if (count > 0) {
    console.log("Gallery already has items, skipping.");
    return;
  }

  // These sample rows share one placeholder image so a fresh install renders
  // without broken pictures. Replace each one by uploading a real photo in
  // the admin gallery, which stores it in Supabase Storage.
  await prisma.galleryImage.createMany({
    data: [
      {
        title: "Beginner Trail Practice Day",
        imageUrl: "/images/hero-image.png",
        altText: "Riders lined up at the start of the beginner trail practice day",
        caption: "New members getting comfortable on the beginner loop.",
        eventDate: new Date("2026-02-14"),
        displayOrder: 1,
      },
      {
        title: "Campus Riders Meetup",
        imageUrl: "/images/hero-image.png",
        altText: "Society members gathered around bikes in the campus parking lot",
        caption: "Monthly meetup before heading out to the trailhead.",
        eventDate: new Date("2026-03-01"),
        displayOrder: 2,
      },
      {
        title: "Motocross Safety Workshop",
        imageUrl: "/images/hero-image.png",
        altText: "Instructor demonstrating protective gear at the safety workshop",
        caption: "Annual gear-check and safety workshop with a local shop.",
        eventDate: new Date("2026-03-20"),
        displayOrder: 3,
      },
      {
        title: "Weekend Enduro Ride",
        imageUrl: "/images/hero-image.png",
        altText: "Rider navigating a rocky section during the weekend enduro ride",
        caption: "Society members tackling the rocky section on the enduro loop.",
        eventDate: new Date("2026-04-05"),
        displayOrder: 4,
      },
    ],
  });
  console.log("Created gallery items.");
}

// Add a couple of sample announcements (only if the table is empty).
async function seedAnnouncements() {
  const count = await prisma.announcement.count();
  if (count > 0) {
    console.log("Announcements already exist, skipping.");
    return;
  }

  await prisma.announcement.createMany({
    data: [
      {
        title: "Beginner Trail Practice Day - Sign Up Open",
        summary: "A low-pressure practice day for new and returning riders.",
        content:
          "We're hosting a beginner-friendly trail practice day at Redrock OHV Park. Loaner bikes and helmets are available for first-time riders. Bring water, closed-toe boots, and a signed waiver. Meet at the society shed at 9:00 AM.",
        eventDate: new Date("2026-08-15T09:00:00"),
        location: "Redrock OHV Park",
        published: true,
      },
      {
        title: "Motocross Safety Workshop This Friday",
        summary: "Mandatory gear check for anyone riding society events this semester.",
        content:
          "Our local gear shop is running a free safety workshop covering helmet fit, body armor, and pre-ride bike checks. Attendance is required for all members planning to join organized rides this semester.",
        eventDate: new Date("2026-08-22T17:00:00"),
        location: "Student Rec Center, Room 118",
        published: true,
      },
    ],
  });
  console.log("Created announcements.");
}

// Add a couple of sample articles (only if the table is empty). "\n\n" in the
// content makes paragraph breaks when rendered.
async function seedArticles() {
  const count = await prisma.article.count();
  if (count > 0) {
    console.log("Articles already exist, skipping.");
    return;
  }

  await prisma.article.createMany({
    data: [
      {
        title: "Weekend Enduro Ride Summary",
        excerpt:
          "Twelve riders took on Redrock's rocky enduro loop for our first big group ride of the semester.",
        content:
          "Twelve riders met early Saturday morning for our first big enduro ride of the semester. The rocky sections near the ridge line tested even our more experienced members, and two riders swapped bikes mid-ride after a flat.\n\nDespite the rough terrain, everyone finished the loop before noon. We wrapped up with tacos at the trailhead and started planning the next ride already.\n\nThanks to everyone who came out, and especially to our returning members who helped guide newer riders through the technical sections.",
        published: true,
        publishedAt: new Date("2026-04-06"),
      },
      {
        title: "Campus Riders Meetup Recap",
        excerpt:
          "Our monthly campus meetup drew a record turnout ahead of spring semester rides.",
        content:
          "This month's campus meetup had our biggest turnout yet, with over twenty students stopping by the parking lot session. We talked through the spring ride schedule, answered gear questions from new members, and signed up several students for their first society ride.\n\nIf you missed it, our next meetup is listed on the announcements page. Bring your bike if you have one, but it's not required to attend.",
        published: true,
        publishedAt: new Date("2026-03-02"),
      },
    ],
  });
  console.log("Created articles.");
}

// Run all the seed steps in order.
async function main() {
  await seedAdmin();
  await seedHomeContent();
  await seedGallery();
  await seedAnnouncements();
  await seedArticles();
}

// Kick it off. On any error, print it and exit with a failure code. Always
// close the database connection when done.
main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
