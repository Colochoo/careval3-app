import Link from "next/link";

// Return link shown on admin add/edit screens, since the admin header no longer
// carries section navigation.
export function BackLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border border-club-earth-light px-3 py-1.5 font-display text-sm uppercase tracking-wider text-club-orange-dark transition-colors hover:border-club-orange-dark hover:text-club-orange"
    >
      <span aria-hidden="true">←</span> {label}
    </Link>
  );
}
