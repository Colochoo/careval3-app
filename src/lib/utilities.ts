// Small reusable helper functions used across the admin forms/actions.

// Form date fields come in as text. This safely turns that text into a Date,
// or returns undefined if the field was empty or not a real date.
export function parseOptionalDate(
  value: FormDataEntryValue | null
): Date | undefined {
  if (!value || typeof value !== "string" || value.trim() === "") {
    return undefined;
  }
  const parsed = new Date(value);
  // Invalid dates give back "NaN" for their time, so guard against that.
  return Number.isNaN(parsed.getTime()) ? undefined : parsed;
}

// Reads the gallery "display order" number from the form. Falls back to 0 if
// the value isn't a whole number.
export function parseDisplayOrder(value: FormDataEntryValue | null): number {
  const parsed = Number(value);
  return Number.isInteger(parsed) ? parsed : 0;
}
