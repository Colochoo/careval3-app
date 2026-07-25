// Helper for checking passwords at login time.
// We never store the real password in the database — only a scrambled "hash".
// bcrypt lets us compare a typed-in password against that stored hash.
import bcrypt from "bcryptjs";

// Returns true if the plain-text password the user typed matches the saved hash.
export async function comparePassword(
  plain: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}
