import Link from "next/link";
import Image from "next/image";
import { faqs, processSteps, serviceAreas, services, testimonials } from "@/data/site-data";

export default function HomePage() {
  return (
    <>
      <section className="page-hero">
        <div className="section-shell grid min-h-[76svh] items-center gap-10 py-14 md:grid-cols-[1.2fr_0.8fr] md:py-20">
          <div className="space-y-6">
            <p className="section-eyebrow stagger-1">Greenline Landscapes</p>
            <h1 className="font-heading text-4xl leading-tight tracking-tight text-[color:var(--ink)] md:text-6xl stagger-2">
              Outdoor spaces that feel calm, look intentional, and stay manageable.
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-[color:var(--muted)] md:text-lg stagger-3">
              We design and maintain residential landscapes with practical planting, durable surfaces, and clear long-term upkeep plans.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/booking" className="btn-primary">Book Consultation</Link>
              <Link href="/services" className="btn-secondary">Explore Services</Link>
            </div>
          </div>

          <div className="surface relative min-h-[340px] overflow-hidden border-none md:min-h-[470px]">
            <Image
              src="/home/hero-after.jpg"
              alt="Landscaped backyard after renovation"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
            <div className="absolute left-6 top-6 rounded-full bg-black/45 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-sand">
              After
            </div>
            <div className="absolute bottom-5 right-5 h-[42%] w-[40%] overflow-hidden rounded-2xl border border-white/60 shadow-soft">
              <Image
                src="/home/hero-before.jpg"
                alt="Backyard before renovation"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/20" />
              <div className="absolute left-2 top-2 rounded-full bg-black/50 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-sand">
                Before
              </div>
            </div>
            <div className="absolute bottom-6 left-6 max-w-[13rem] rounded-2xl border border-white/30 bg-black/30 p-4 text-sm leading-relaxed text-white/90">
              Built for homeowners who want better curb appeal without high-maintenance routines.
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell py-16">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="section-eyebrow">Core Services</p>
            <h2 className="section-title mt-2">Landscaping built around real daily use</h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-[color:var(--muted)]">
            Each scope is shaped around sunlight, drainage, maintenance capacity, and how your family uses the space.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {services.map((service) => (
            <article key={service.slug} className="grid-card">
              <h3 className="font-heading text-2xl tracking-tight">{service.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[color:var(--muted)]">{service.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell py-16">
        <p className="section-eyebrow">How We Work</p>
        <h2 className="section-title mt-2">Simple process. Clear decisions.</h2>
        <div className="mt-8 grid gap-3 md:grid-cols-2">
          {processSteps.map((step, idx) => (
            <div key={step} className="grid-card">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--brand)]">Step {idx + 1}</p>
              <p className="mt-3 text-base leading-relaxed">{step}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-shell py-16">
        <p className="section-eyebrow">Service Footprint</p>
        <h2 className="section-title mt-2">Neighborhood-focused scheduling</h2>
        <p className="section-copy mt-3">We cluster nearby jobs to keep timelines efficient and service reliable.</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {serviceAreas.map((area) => (
            <span key={area} className="rounded-full border border-[color:var(--line)] bg-white/70 px-4 py-2 text-sm text-[color:var(--ink)]">
              {area}
            </span>
          ))}
        </div>
      </section>

      <section className="section-shell py-16">
        <p className="section-eyebrow">Client Feedback</p>
        <h2 className="section-title mt-2">What homeowners notice most</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {testimonials.map((item) => (
            <blockquote key={item.name} className="grid-card">
              <p className="text-sm leading-relaxed text-[color:var(--muted)]">“{item.quote}”</p>
              <footer className="mt-4 text-sm font-semibold text-[color:var(--ink)]">{item.name}</footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="section-shell py-16">
        <p className="section-eyebrow">FAQ</p>
        <h2 className="section-title mt-2">Common planning questions</h2>
        <div className="mt-8 space-y-3">
          {faqs.map((item) => (
            <details key={item.q} className="surface p-5">
              <summary className="cursor-pointer font-semibold">{item.q}</summary>
              <p className="mt-3 text-sm leading-relaxed text-[color:var(--muted)]">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section-shell py-16 pb-24">
        <div className="surface flex flex-col gap-5 bg-[linear-gradient(145deg,rgba(39,74,53,0.96),rgba(70,108,81,0.92))] p-8 text-sand md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-sand/80">Ready When You Are</p>
            <h2 className="mt-2 font-heading text-3xl leading-tight tracking-tight md:text-4xl">Let&apos;s plan a landscape that fits your routine.</h2>
            <p className="mt-2 max-w-xl text-sm text-sand/85 md:text-base">Book a consultation and get a clear scope, timeline, and next-step recommendation.</p>
          </div>
          <Link href="/booking" className="inline-flex items-center justify-center rounded-full bg-sand px-6 py-3 text-sm font-semibold text-[color:var(--brand)] transition hover:-translate-y-0.5 hover:bg-white">
            Book Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
