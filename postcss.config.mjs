// PostCSS config. PostCSS processes our CSS during the build. We use two
// plugins: tailwindcss (turns Tailwind classes into real CSS) and autoprefixer
// (adds browser-specific prefixes so styles work across browsers).
const config = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};

export default config;
