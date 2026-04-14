import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-[color:var(--line)] bg-[color:var(--surface)]/95">
      <div className="section-shell grid gap-10 py-12 md:grid-cols-3">
        <section className="space-y-3">
          <p className="section-eyebrow">Greenline Landscapes</p>
          <p className="font-heading text-2xl tracking-tight text-[color:var(--ink)]">Designed for beauty. Built for real life.</p>
          <p className="max-w-sm text-sm leading-relaxed text-[color:var(--muted)]">
            Practical residential landscaping, routine care, and thoughtful upgrades that hold up season after season.
          </p>
        </section>

        <section className="text-sm text-[color:var(--muted)]">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--ink)]">Quick Links</p>
          <div className="mt-3 space-y-2">
            <p><Link href="/services" className="transition hover:text-[color:var(--brand)]">Services</Link></p>
            <p><Link href="/gallery" className="transition hover:text-[color:var(--brand)]">Project Gallery</Link></p>
            <p><Link href="/booking" className="transition hover:text-[color:var(--brand)]">Booking & Quote</Link></p>
            <p><Link href="/service-areas" className="transition hover:text-[color:var(--brand)]">Service Areas</Link></p>
          </div>
        </section>

        <section className="text-sm text-[color:var(--muted)]">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--ink)]">Contact</p>
          <div className="mt-3 space-y-2 leading-relaxed">
            <p>hello@greenlinelandscapes.com</p>
            <p>+1 (555) 210-8844</p>
            <p>Mon-Sat, 8:00 AM - 6:00 PM</p>
          </div>
        </section>
      </div>
    </footer>
  );
}
