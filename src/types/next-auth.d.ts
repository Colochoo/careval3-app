// TypeScript "type augmentation" for Auth.js. Out of the box, the session user
// only has name/email/image. Here we tell TypeScript that OUR user also has an
// `id` and a `role`, so we can read session.user.role without type errors.
import { type DefaultSession } from "next-auth";

declare module "@auth/core/types" {
  interface Session {
    user: {
      id: string;
      role: "ADMIN";
    } & DefaultSession["user"];
  }

  interface User {
    role: "ADMIN";
  }
}

declare module "@auth/core/jwt" {
  interface JWT {
    id: string;
    role: "ADMIN";
  }
}
