import Link from "next/link";

const navItems = [
  ["Services", "/services"],
  ["Gallery", "/gallery"],
  ["Booking", "/booking"],
  ["Service Areas", "/service-areas"],
  ["About", "/about"],
  ["Contact", "/contact"]
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[color:var(--line)] bg-[color:var(--surface)]/90 backdrop-blur-xl">
      <div className="section-shell flex min-h-[4.35rem] items-center justify-between gap-4 py-2">
        <Link href="/" className="group flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[color:var(--line)] bg-[color:var(--surface-strong)] text-[11px] font-semibold uppercase tracking-[0.18em] text-[color:var(--brand)]">
            GL
          </span>
          <span className="font-heading text-lg font-semibold tracking-tight text-[color:var(--ink)] transition group-hover:text-[color:var(--brand)] md:text-xl">
            Greenline Landscapes
          </span>
        </Link>

        <nav className="hidden items-center gap-5 text-sm font-medium text-[color:var(--muted)] md:flex">
          {navItems.map(([label, href]) => (
            <Link key={href} href={href} className="transition hover:text-[color:var(--brand)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--surface)]">
              {label}
            </Link>
          ))}
        </nav>

        <Link href="/booking" className="btn-primary hidden md:inline-flex">
          Book Consultation
        </Link>
      </div>
    </header>
  );
}
