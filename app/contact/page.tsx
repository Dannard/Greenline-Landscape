import Link from "next/link";

export default function ContactPage() {
  return (
    <div className="pb-24">
      <section className="page-hero">
        <div className="section-shell py-14 md:py-16">
          <p className="section-eyebrow">Contact</p>
          <h1 className="section-title mt-2">Reach out for planning, maintenance, or upgrades</h1>
          <p className="section-copy mt-3">
            Call, email, or send a booking request. We typically respond within one business day.
          </p>
        </div>
      </section>

      <section className="section-shell py-10">
        <div className="grid gap-4 md:grid-cols-2">
          <section className="grid-card">
            <h2 className="font-heading text-2xl tracking-tight">Reach Us</h2>
            <p className="mt-3 text-sm text-[color:var(--muted)]">hello@greenlinelandscapes.com</p>
            <p className="text-sm text-[color:var(--muted)]">+1 (555) 210-8844</p>
            <p className="text-sm text-[color:var(--muted)]">Mon-Sat, 8:00 AM - 6:00 PM</p>
          </section>
          <section className="grid-card">
            <h2 className="font-heading text-2xl tracking-tight">Response Promise</h2>
            <p className="mt-3 text-sm leading-relaxed text-[color:var(--muted)]">
              New consultation and quote requests are reviewed daily. For urgent maintenance concerns, include photos and your preferred callback window.
            </p>
            <Link href="/booking" className="btn-primary mt-4 inline-flex">Start Booking</Link>
          </section>
        </div>
      </section>
    </div>
  );
}
