/**
 * Updates the existing administrator's email, name, and password from the
 * ADMIN_* environment variables.
 *
 * This is deliberately separate from the seed script: seeding must never
 * overwrite an existing password, so changing credentials is an explicit,
 * one-off command instead.
 *
 *   npm run db:set-admin
 */
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

// A standalone script (not part of the app) — we run it by hand with
// `npm run db:set-admin`. It needs its own Prisma client since it runs outside
// Next.js.
const prisma = new PrismaClient();

async function main() {
  // Read the new credentials from the environment (.env).
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  const name = process.env.ADMIN_NAME;

  // Basic safety checks before we touch anything.
  if (!email || !password) {
    throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD must be set in .env before running this.");
  }
  if (password.length < 8) {
    throw new Error("ADMIN_PASSWORD must be at least 8 characters.");
  }

  // Find the admin account(s). We expect exactly one.
  const admins = await prisma.user.findMany({ where: { role: "ADMIN" } });

  if (admins.length === 0) {
    throw new Error("No administrator exists yet. Run `npm run db:seed` first.");
  }
  if (admins.length > 1) {
    // If somehow there are several, bail out rather than guess which to change.
    throw new Error(
      `Found ${admins.length} administrators, so it is unclear which to update. ` +
        "Remove the extra rows with `npm run db:studio` first."
    );
  }

  const admin = admins[0];
  // Scramble the new password before saving it (10 = how much work bcrypt does).
  const passwordHash = await bcrypt.hash(password, 10);

  // Save the new email + password (and name only if one was provided).
  await prisma.user.update({
    where: { id: admin.id },
    data: { email, passwordHash, ...(name ? { name } : {}) },
  });

  console.log(`Updated administrator.`);
  console.log(`  email: ${admin.email} -> ${email}`);
  console.log(`  password: updated`);
  if (name && name !== admin.name) {
    console.log(`  name: ${admin.name} -> ${name}`);
  }
  console.log(`\nSign in at /admin/login with the new email and password.`);
}

// Run the script. If anything throws, print a friendly message and exit with a
// non-zero code (so a failed run is obvious). Always disconnect at the end.
main()
  .catch((error: unknown) => {
    // A duplicate email is the one failure worth explaining plainly.
    const message = error instanceof Error ? error.message : String(error);
    console.error(
      message.includes("Unique constraint")
        ? "That email is already used by another account."
        : message
    );
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
