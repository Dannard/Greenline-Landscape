export default function AboutPage() {
  return (
    <div className="pb-24">
      <section className="page-hero">
        <div className="section-shell py-14 md:py-16">
          <p className="section-eyebrow">About</p>
          <h1 className="section-title mt-2">Practical landscaping with thoughtful art direction</h1>
          <p className="section-copy mt-3 max-w-3xl">
            We build outdoor spaces that look composed and stay easy to maintain, with clear communication from planning to completion.
          </p>
        </div>
      </section>

      <section className="section-shell py-10">
        <div className="grid gap-4 md:grid-cols-2">
          <section className="grid-card">
            <h2 className="font-heading text-2xl tracking-tight">Our Approach</h2>
            <p className="mt-2 text-sm leading-relaxed text-[color:var(--muted)]">
              Every project begins with daily use patterns: movement through the yard, sunlight zones, watering realities, and seasonal upkeep.
            </p>
          </section>
          <section className="grid-card">
            <h2 className="font-heading text-2xl tracking-tight">What Clients Value</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-[color:var(--muted)]">
              <li>Clear timelines and communication</li>
              <li>Detailed scopes before work starts</li>
              <li>Reliable maintenance programs</li>
            </ul>
          </section>
        </div>
      </section>
    </div>
  );
}
