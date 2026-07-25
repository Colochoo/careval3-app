// This is the API endpoint Auth.js uses for sign-in / sign-out / session.
// The actual logic lives in auth.ts (repo root); here we just expose its
// GET and POST handlers at the route /api/auth/... (the [...nextauth] folder
// name is a "catch-all" so it handles every auth sub-path).
import { handlers } from "../../../../../auth";

export const { GET, POST } = handlers;
