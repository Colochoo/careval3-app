// This file sets up Auth.js (NextAuth) — the whole login system lives here.
// It exports four things the rest of the app uses:
//   handlers → the /api/auth route,   signIn/signOut → the login/logout buttons,
//   auth     → reads the current session (used by middleware and requireAdmin).
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma";
import { comparePassword } from "@/lib/password";
import { loginSchema } from "@/lib/validation";

export const { handlers, signIn, signOut, auth } = NextAuth({
  // Store the session as a JWT (a signed token in a cookie), so we don't need a
  // separate sessions table in the database.
  session: { strategy: "jwt" },
  // Where to send people who need to log in.
  pages: { signIn: "/admin/login" },
  providers: [
    // "Credentials" = plain email + password login (no Google/GitHub/etc.).
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      // This runs when someone submits the login form. Return the user object
      // if the login is valid, or null to reject it.
      async authorize(rawCredentials) {
        // 1. Make sure the email/password are actually present and well-formed.
        const parsed = loginSchema.safeParse(rawCredentials);
        if (!parsed.success) {
          return null;
        }

        // 2. Look up the user by email.
        const user = await prisma.user.findUnique({
          where: { email: parsed.data.email },
        });
        if (!user) {
          return null;
        }

        // 3. Compare the typed password against the stored hash.
        const passwordMatches = await comparePassword(
          parsed.data.password,
          user.passwordHash
        );
        if (!passwordMatches) {
          return null;
        }

        // 4. Success — hand back the fields we want in the session.
        return {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        };
      },
    }),
  ],
  // Callbacks let us customize what goes into the token and session. By default
  // Auth.js doesn't include our custom id/role, so we copy them across here.
  callbacks: {
    // Runs when the token is created/updated. On login, copy id + role into it.
    async jwt({ token, user }) {
      if (user?.id) {
        token.id = user.id;
        token.role = user.role;
      }
      return token;
    },
    // Runs whenever the session is read. Copy id + role from the token onto
    // session.user so our code can check session.user.role.
    async session({ session, token }) {
      session.user.id = token.id;
      session.user.role = token.role;
      return session;
    },
  },
});
