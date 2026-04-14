import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { serviceAreas } from "@/data/site-data";

interface PageProps {
  params: Promise<{ area: string }>;
}

function formatSlug(value: string) {
  return value.toLowerCase().replace(/\s+/g, "-");
}

function bySlug(slug: string) {
  return serviceAreas.find((area) => formatSlug(area) === slug);
}

export function generateStaticParams() {
  return serviceAreas.map((area) => ({ area: formatSlug(area) }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { area: slug } = await params;
  const area = bySlug(slug);

  if (!area) {
    return { title: "Area Not Found" };
  }

  return {
    title: `${area} Landscaping Services | Greenline Landscapes`,
    description: `Landscaping, maintenance, and consultation services in ${area}.`
  };
}

export default async function ServiceAreaDetailPage({ params }: PageProps) {
  const { area: slug } = await params;
  const area = bySlug(slug);

  if (!area) {
    notFound();
  }

  return (
    <div className="pb-24">
      <section className="page-hero">
        <div className="section-shell py-14 md:py-16">
          <p className="section-eyebrow">Local Service Area</p>
          <h1 className="section-title mt-2">Landscaping in {area}</h1>
          <p className="section-copy mt-3 max-w-3xl">
            Greenline Landscapes provides makeovers, routine garden care, and hardscape updates for homeowners in {area}.
          </p>
        </div>
      </section>

      <section className="section-shell py-10">
        <div className="grid-card max-w-3xl">
          <h2 className="font-heading text-2xl tracking-tight">Typical requests in {area}</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-[color:var(--muted)]">
            <li>Low-maintenance planting plans for seasonal conditions</li>
            <li>Routine lawn and shrub upkeep for curb appeal</li>
            <li>Patio refreshes and drainage fixes for backyard usability</li>
          </ul>
          <Link href="/booking" className="btn-primary mt-6 inline-flex">
            Book Consultation in {area}
          </Link>
        </div>
      </section>
    </div>
  );
}
