import { faqs, services } from "@/data/site-data";

export default function ServicesPage() {
  return (
    <div className="pb-24">
      <section className="page-hero">
        <div className="section-shell py-14 md:py-16">
          <p className="section-eyebrow">Services</p>
          <h1 className="section-title mt-2">Landscaping services with practical scope and upkeep in mind</h1>
          <p className="section-copy mt-3">Each package balances visual impact, function, and long-term maintenance effort.</p>
        </div>
      </section>

      <section className="section-shell py-10">
        <div className="grid gap-4 md:grid-cols-2">
          {services.map((service) => (
            <article key={service.slug} className="grid-card">
              <h2 className="font-heading text-2xl tracking-tight">{service.name}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[color:var(--muted)]">{service.summary}</p>
              <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-[color:var(--muted)]">
                <li>Site assessment and practical recommendations</li>
                <li>Clear scope and timeline before work begins</li>
                <li>Maintenance guidance for long-term results</li>
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell py-8">
        <p className="section-eyebrow">FAQ</p>
        <h2 className="section-title mt-2">Pricing and process</h2>
        <div className="mt-6 space-y-3">
          {faqs.map((item) => (
            <details key={item.q} className="surface p-5">
              <summary className="cursor-pointer font-semibold">{item.q}</summary>
              <p className="mt-3 text-sm leading-relaxed text-[color:var(--muted)]">{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
