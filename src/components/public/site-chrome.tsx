"use client";

import { usePathname } from "next/navigation";

// The public header and footer wrap every page except the admin area, which
// has its own header. Hiding them here keeps the root layout as the single
// place that renders page chrome.
export function SiteChrome({
  header,
  footer,
  children,
}: {
  header: React.ReactNode;
  footer: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin") ?? false;

  return (
    <>
      {!isAdmin && header}
      <div className="flex-1">{children}</div>
      {!isAdmin && footer}
    </>
  );
}
