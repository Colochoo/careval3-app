// The root layout — this wraps EVERY page in the app. It sets up the fonts,
// the <html>/<body> tags, the page title, and the shared header/footer.
import type { Metadata } from "next";
import { Oswald, Work_Sans } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/public/site-header";
import { SiteFooter } from "@/components/public/site-footer";
import { SiteChrome } from "@/components/public/site-chrome";

// Load two Google fonts. Each gets a CSS variable so Tailwind can use them
// (--font-display for headings, --font-body for normal text).
const oswald = Oswald({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

// Shows in the browser tab and helps search engines.
export const metadata: Metadata = {
  title: "University Dirt Bike Society",
  description: "Motocross, enduro, and trail riding for university students.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${oswald.variable} ${workSans.variable}`}>
      <body className="flex min-h-screen flex-col font-body">
        {/* Accessibility: a hidden link that appears when you press Tab, letting
            keyboard users jump straight to the main content. */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-club-orange-dark focus:px-4 focus:py-2 focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        {/* SiteChrome shows the header + footer on public pages, and hides them
            on /admin pages (which have their own header). */}
        <SiteChrome header={<SiteHeader />} footer={<SiteFooter />}>
          {children}
        </SiteChrome>
      </body>
    </html>
  );
}
