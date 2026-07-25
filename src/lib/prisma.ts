// Sets up the Prisma client — this is the object we use everywhere to talk to
// the PostgreSQL database (e.g. prisma.article.findMany()).
import { PrismaClient } from "@prisma/client";

// In development, Next.js reloads our code a lot on every save. If we made a
// brand-new PrismaClient each time, we'd open too many database connections.
// So we stash one client on the global object and reuse it.
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// Reuse the existing client if we already made one, otherwise create it.
export const prisma = globalForPrisma.prisma ?? new PrismaClient();

// Only cache it on the global in development; production makes a fresh one.
if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
