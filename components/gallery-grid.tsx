"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { projects } from "@/data/site-data";

const filters = ["All", ...new Set(projects.map((project) => project.service))];
const SLIDER_MIN = 8;
const SLIDER_MAX = 92;

function clampPercent(value: number) {
  return Math.min(SLIDER_MAX, Math.max(SLIDER_MIN, value));
}

function ComparisonCard({ project }: { project: (typeof projects)[number] }) {
  const [slider, setSlider] = useState(50);

  function updateFromClientX(clientX: number, container: HTMLDivElement) {
    const bounds = container.getBoundingClientRect();
    if (!bounds.width) return;
    const relativeX = clientX - bounds.left;
    const percent = clampPercent((relativeX / bounds.width) * 100);
    setSlider(percent);
  }

  return (
    <article className="surface overflow-hidden">
      <div
        className="relative h-56 overflow-hidden bg-[#d8d2c0] md:h-64"
        onMouseMove={(event) => updateFromClientX(event.clientX, event.currentTarget)}
        onTouchStart={(event) => {
          const touch = event.touches[0];
          if (touch) updateFromClientX(touch.clientX, event.currentTarget);
        }}
        onTouchMove={(event) => {
          const touch = event.touches[0];
          if (touch) updateFromClientX(touch.clientX, event.currentTarget);
        }}
      >
        <Image src={project.afterImage} alt={`${project.title} after`} fill className="object-cover" />
        <Image
          src={project.beforeImage}
          alt={`${project.title} before`}
          fill
          className="object-cover"
          style={{ clipPath: `inset(0 ${100 - slider}% 0 0)` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" aria-hidden="true" />
        <div
          className="absolute inset-y-0 w-[2px] bg-white/80 shadow-[0_0_0_1px_rgba(47,69,55,0.28)]"
          style={{ left: `calc(${slider}% - 1px)` }}
        />
        <div
          className="absolute top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/80 bg-black/35 backdrop-blur-sm"
          style={{ left: `${slider}%` }}
          aria-hidden="true"
        />
        <div className="absolute left-3 top-3 rounded-full bg-black/45 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-sand">
          Before
        </div>
        <div className="absolute right-3 top-3 rounded-full bg-black/45 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-sand">
          After
        </div>
      </div>
      <div className="space-y-2 p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.17em] text-[color:var(--brand)]">{project.service}</p>
        <h3 className="font-heading text-2xl tracking-tight">{project.title}</h3>
        <p className="text-sm leading-relaxed text-[color:var(--muted)]">{project.note}</p>
        <p className="text-xs text-[color:var(--muted)]">{project.before} → {project.after}</p>
      </div>
    </article>
  );
}

export function GalleryGrid() {
  const [activeFilter, setActiveFilter] = useState("All");

  const visibleProjects = useMemo(() => {
    if (activeFilter === "All") return projects;
    return projects.filter((project) => project.service === activeFilter);
  }, [activeFilter]);

  return (
    <section className="section-shell py-14">
      <div className="mb-6 flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActiveFilter(filter)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              activeFilter === filter
                ? "bg-[color:var(--brand)] text-sand"
                : "border border-[color:var(--line)] bg-[color:var(--surface)] hover:border-[color:var(--brand-2)]"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {visibleProjects.map((project) => (
          <ComparisonCard key={project.id} project={project} />
        ))}
      </div>

      <p className="mt-8 text-sm text-[color:var(--muted)]">
        Move your cursor (or drag on mobile) across each image to reveal before/after changes.
      </p>
    </section>
  );
}
