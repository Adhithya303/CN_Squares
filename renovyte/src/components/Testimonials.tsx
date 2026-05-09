"use client";

import ScrollReveal from "./ScrollReveal";

const testimonials = [
  {
    quote:
      "Renovyte transformed our vision into a space that exceeds anything we imagined. Their attention to material and light is extraordinary.",
    name: "Sarah & David Chen",
    role: "Homeowners, The Glass Pavilion",
  },
  {
    quote:
      "Working with a founder-led studio meant our project never felt like just another job. The design integrity was evident in every decision.",
    name: "Marcus Webb",
    role: "Director, Meridian Properties",
  },
  {
    quote:
      "They didn't just renovate our building — they uncovered its soul. The blend of historic preservation and modern intervention is seamless.",
    name: "Elena Torres",
    role: "Gallery Owner, Loft Revival",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-bg-cream border-t-2 border-accent py-20 md:py-28">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <ScrollReveal>
          <div className="text-center mb-14">
            <p className="text-[11px] uppercase tracking-[0.2em] text-text-muted font-body mb-4">
              Client Words
            </p>
            <h2 className="font-display text-text-dark text-4xl md:text-5xl font-light">
              Testimonials
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {testimonials.map((t, i) => (
            <ScrollReveal key={t.name} delay={i * 0.12}>
              <div className="flex flex-col h-full">
                {/* Quote mark */}
                <span className="font-display text-accent text-5xl leading-none mb-4">
                  &ldquo;
                </span>

                <blockquote className="font-body text-text-dark/80 text-sm leading-relaxed flex-grow italic">
                  {t.quote}
                </blockquote>

                <div className="mt-6 pt-4 border-t border-text-dark/10">
                  <p className="font-body text-text-dark text-sm font-medium">
                    {t.name}
                  </p>
                  <p className="font-body text-text-muted text-[12px] mt-0.5">
                    {t.role}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
