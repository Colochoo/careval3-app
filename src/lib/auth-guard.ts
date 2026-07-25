// The security check every admin action calls before touching the database.
// Middleware protects the /admin PAGES, but a Server Action can be called
// directly, so each action re-checks the login here too (defense in depth).
import { auth } from "../../auth";

// The shape of the logged-in admin's info we hand back to callers.
export type AdminSession = {
  id: string;
  email: string;
  name: string;
  role: "ADMIN";
};

// Reads the current session. If there's no logged-in ADMIN, it throws — which
// the calling action catches and turns into a "you must be signed in" message.
export async function requireAdmin(): Promise<AdminSession> {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") {
    throw new Error("UNAUTHORIZED");
  }
  return {
    id: session.user.id,
    email: session.user.email ?? "",
    name: session.user.name ?? "",
    role: "ADMIN",
  };
}
