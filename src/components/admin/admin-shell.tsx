"use client";

import { usePathname } from "next/navigation";

// Hides the admin nav (dashboard links, logout) on the login route, since
// that page renders before the visitor is authenticated.
export function AdminShell({
  nav,
  children,
}: {
  nav: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isLoginPage = pathname === "/admin/login";

  return (
    <div className="min-h-screen bg-club-bg">
      {!isLoginPage && nav}
      <main id="main-content" className={isLoginPage ? "" : "mx-auto max-w-5xl px-6 py-8"}>
        {children}
      </main>
    </div>
  );
}
