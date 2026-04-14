export const services = [
  {
    slug: "garden-makeovers",
    name: "Garden Makeovers",
    summary: "Full redesigns with practical planting and easy-care layouts."
  },
  {
    slug: "lawn-care",
    name: "Routine Lawn & Garden Care",
    summary: "Scheduled mowing, edging, pruning, and seasonal cleanup."
  },
  {
    slug: "hardscaping",
    name: "Patios & Hardscaping",
    summary: "Paths, retaining borders, and durable outdoor living surfaces."
  },
  {
    slug: "irrigation",
    name: "Irrigation & Drainage",
    summary: "Smart watering setups and drainage fixes to prevent patchy lawns."
  }
] as const;

export const processSteps = [
  "Book a consultation and tell us your goals.",
  "We assess your property and budget constraints.",
  "Receive a clear plan with scope and timeline.",
  "Installation or upkeep starts with regular updates."
] as const;

export const testimonials = [
  {
    name: "Maria T.",
    quote: "They turned an overgrown yard into a clean, usable space in two weeks."
  },
  {
    name: "Jonathan P.",
    quote: "Reliable maintenance and clear communication every month."
  },
  {
    name: "Alex + Kim",
    quote: "Our new patio and planting plan finally made the backyard functional."
  }
] as const;

export const projects = [
  {
    id: "p1",
    service: "Garden Makeovers",
    title: "Steep-Slope Front Yard Reset",
    note: "Regraded entry beds, native shrubs, and low-water mulch strategy.",
    beforeImage: "/gallery/steep-slope-before.jpg",
    afterImage: "/gallery/steep-slope-after.jpg",
    before: "Overgrown slope and runoff issues",
    after: "Layered planting with clear paths"
  },
  {
    id: "p2",
    service: "Routine Lawn & Garden Care",
    title: "Seasonal Recovery Program",
    note: "6-week intervention improved lawn density and reduced bare patches.",
    beforeImage: "/gallery/lawn-recovery-before.jpg",
    afterImage: "/gallery/lawn-recovery-after.jpg",
    before: "Patchy turf and heavy weed growth",
    after: "Consistent coverage and healthy borders"
  },
  {
    id: "p3",
    service: "Patios & Hardscaping",
    title: "Compact Family Patio Build",
    note: "Installed paver patio with integrated edging and drainage channel.",
    beforeImage: "/gallery/patio-build-before.jpg",
    afterImage: "/gallery/patio-build-after.jpg",
    before: "Uneven dirt area collecting water",
    after: "Level patio zone for dining"
  }
] as const;

export const serviceAreas = [
  "Northwood",
  "Maple Creek",
  "Riverside",
  "Oakview",
  "Cedar Hill",
  "Brookfield"
] as const;

export const faqs = [
  {
    q: "Do you provide fixed pricing?",
    a: "Most projects are quoted after a site visit. Routine care plans use monthly pricing tiers."
  },
  {
    q: "How fast can you start?",
    a: "Consultations are usually available within 5-7 days. Installation start dates depend on scope and season."
  },
  {
    q: "Do you handle small yards?",
    a: "Yes. Small-space plans are one of our most requested services."
  }
] as const;
