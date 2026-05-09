import type { Metadata } from "next";
import PortfolioGrid from "@/components/PortfolioGrid";

export const metadata: Metadata = {
  title: "Portfolio — Renovyte",
  description:
    "Explore our portfolio of residential, commercial, and institutional architecture projects.",
};

export default function PortfolioPage() {
  return (
    <div className="pt-[72px]">
      {/* Page Header */}
      <section className="bg-bg-dark py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 text-center">
          <p className="text-[11px] uppercase tracking-[0.2em] text-text-muted font-body mb-4">
            Our Work
          </p>
          <h1 className="font-display text-text-primary text-5xl md:text-6xl font-light">
            Portfolio
          </h1>
          <p className="font-body text-text-primary/60 text-base mt-4 max-w-lg mx-auto">
            A curated selection of projects spanning residential retreats,
            commercial landmarks, and civic spaces.
          </p>
        </div>
      </section>

      <PortfolioGrid showHeader={false} />
    </div>
  );
}
