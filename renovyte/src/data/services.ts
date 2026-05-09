export interface Service {
  icon: string;
  title: string;
  description: string;
}

export const services: Service[] = [
  {
    icon: "M3 21h18M3 7v14M21 7v14M6 7V3h12v4M9 21V11h6v10M12 11V7",
    title: "Architectural Design",
    description:
      "From concept sketches to construction documents — we craft buildings that balance bold vision with meticulous detail.",
  },
  {
    icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4",
    title: "Interior Spaces",
    description:
      "Material-driven interiors that feel curated, not decorated. Every surface, fixture, and finish tells a story.",
  },
  {
    icon: "M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l5.447 2.724A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7",
    title: "Site Planning & Consultation",
    description:
      "Strategic site analysis, zoning navigation, and master planning to unlock a property's full potential.",
  },
];
