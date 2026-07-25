// Middleware runs BEFORE a page loads. We use it as the front-door guard for
// the /admin area: it decides whether to let you through or redirect you.
import { NextResponse } from "next/server";
import { auth } from "../auth";

export default auth((req) => {
  const { pathname } = req.nextUrl;
  const isLoginPage = pathname === "/admin/login";
  const isAdminRoute = pathname.startsWith("/admin");
  const isAuthenticatedAdmin = req.auth?.user?.role === "ADMIN";

  // Trying to open an admin page (other than login) while not signed in?
  // Send them to the login page.
  if (isAdminRoute && !isLoginPage && !isAuthenticatedAdmin) {
    const loginUrl = new URL("/admin/login", req.nextUrl.origin);
    return NextResponse.redirect(loginUrl);
  }

  // Already signed in but sitting on the login page? Skip them to the dashboard.
  if (isLoginPage && isAuthenticatedAdmin) {
    const dashboardUrl = new URL("/admin", req.nextUrl.origin);
    return NextResponse.redirect(dashboardUrl);
  }

  // Otherwise let the request continue as normal.
  return NextResponse.next();
});

// Only run this middleware for URLs under /admin (that's what the matcher means).
export const config = {
  matcher: ["/admin/:path*"],
};
