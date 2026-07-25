// Tailwind CSS config. This is where we extend Tailwind with our own custom
// colors and fonts, so we can write classes like `bg-club-orange` or
// `font-display` throughout the app.
/** @type {import('tailwindcss').Config} */
module.exports = {
  // Tailwind scans these files for class names so it only builds the CSS we use.
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // The club's color palette (dirt-bike orange + warm earthy neutrals).
      // Each name here becomes usable as text-/bg-/border- classes.
      colors: {
        "club-bg": "#FAF6EF", // warm off-white page background
        "club-charcoal": "#2A2622", // dark text
        "club-orange": "#E4572E", // main accent
        "club-orange-dark": "#C4441F", // darker accent for buttons/links
        "club-earth": "#6B5B45", // muted brown for secondary text
        "club-earth-light": "#D8CBB4", // light tan for borders/dividers
        "club-success": "#4B6B3A", // green for success messages
      },
      // Hook up the two Google fonts loaded in layout.tsx (via CSS variables).
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"], // Oswald, for headings
        body: ["var(--font-body)", "sans-serif"], // Work Sans, for body text
      },
      // A diagonal stripe pattern used for the tire-tread divider (.tread-rule).
      backgroundImage: {
        tread:
          "repeating-linear-gradient(115deg, currentColor 0, currentColor 3px, transparent 3px, transparent 14px)",
      },
    },
  },
  plugins: [],
};
