// The dark bar at the top of every admin page: the "Admin Dashboard" brand in
// the middle, plus "View public site" and a "Log out" button on the right.
import Link from "next/link";
import Image from "next/image";
import { signOut } from "../../../auth";

export function AdminNav() {
  return (
    <nav className="bg-club-charcoal text-club-bg">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-4 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:gap-4">
        {/* Empty left cell balances the actions cell so the brand sits dead center. */}
        <div className="hidden sm:block" />
        {/* Brand: logo + admin title + admin icon, links back to the dashboard. */}
        <Link href="/admin" className="flex items-center gap-3">
          <Image
            src="/images/UDBS-logo-mark.png"
            alt=""
            width={144}
            height={144}
            className="h-9 w-9 shrink-0"
          />
          <span className="font-display text-lg uppercase tracking-wide">Admin Dashboard</span>
          {/* Gear icon is solid black art; invert it to white for the dark bar. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/admin-icon.svg"
            alt=""
            aria-hidden="true"
            className="h-7 w-auto shrink-0 brightness-0 invert"
          />
        </Link>

        <div className="flex items-center gap-4 sm:justify-end">
          <Link
            href="/"
            className="text-sm text-club-bg/60 hover:text-club-orange focus-visible:ring-offset-club-charcoal"
          >
            View public site
          </Link>
          <form
            action={async () => {
              "use server";
              await signOut({ redirectTo: "/admin/login" });
            }}
          >
            <button
              type="submit"
              className="border border-club-bg/30 px-3 py-1 font-display text-xs uppercase tracking-wider hover:border-club-orange hover:text-club-orange focus-visible:ring-offset-club-charcoal"
            >
              Log out
            </button>
          </form>
        </div>
      </div>
      <div className="tread-rule text-club-orange/70" />
    </nav>
  );
}
