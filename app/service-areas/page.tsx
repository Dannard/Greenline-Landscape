import Link from "next/link";
import { serviceAreas } from "@/data/site-data";

function toSlug(value: string) {
  return value.toLowerCase().replace(/\s+/g, "-");
}

export default function ServiceAreasPage() {
  return (
    <div className="pb-24">
      <section className="page-hero">
        <div className="section-shell py-14 md:py-16">
          <p className="section-eyebrow">Service Areas</p>
          <h1 className="section-title mt-2">Local neighborhoods we currently serve</h1>
          <p className="section-copy mt-3 max-w-3xl">
            We provide residential landscaping and maintenance across nearby communities with route-focused scheduling.
          </p>
        </div>
      </section>

      <section className="section-shell py-10">
        <div className="grid gap-4 md:grid-cols-2">
          {serviceAreas.map((area) => (
            <article key={area} className="grid-card">
              <h2 className="font-heading text-2xl tracking-tight">{area}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[color:var(--muted)]">
                Residential makeovers, routine maintenance, irrigation checks, and seasonal refreshes.
              </p>
              <Link href={`/service-areas/${toSlug(area)}`} className="mt-4 inline-flex text-sm font-semibold text-[color:var(--brand)] transition hover:text-[color:var(--brand-2)]">
                View {area} page
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
