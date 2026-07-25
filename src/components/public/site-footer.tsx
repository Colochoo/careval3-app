// The footer shown at the bottom of every public page. Just static info —
// the club name, a tagline, and a contact email.
export function SiteFooter() {
  return (
    <footer className="mt-auto bg-club-charcoal text-club-bg">
      {/* Decorative tire-tread stripe (styled in globals.css). */}
      <div className="tread-rule text-club-orange/70" />
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-sm uppercase tracking-wider text-club-bg">
            University Dirt Bike Society
          </p>
          <p className="mt-1 text-sm text-club-bg/60">
            Motocross · Enduro · ATV · Trail Riding — riders welcome, all skill levels.
          </p>
        </div>
        <div className="text-sm text-club-bg/60 sm:text-right">
          <p>hello@dirtbikesociety.com</p>
        </div>
      </div>
    </footer>
  );
}
