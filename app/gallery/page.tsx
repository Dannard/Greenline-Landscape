import { GalleryGrid } from "@/components/gallery-grid";

export default function GalleryPage() {
  return (
    <>
      <section className="page-hero">
        <div className="section-shell py-14 md:py-16">
          <p className="section-eyebrow">Gallery</p>
          <h1 className="section-title mt-2">Before and after project outcomes</h1>
          <p className="section-copy mt-3 max-w-3xl">
            Filter by service type, compare project transformations, and review concise case notes from real jobs.
          </p>
        </div>
      </section>
      <GalleryGrid />
    </>
  );
}
