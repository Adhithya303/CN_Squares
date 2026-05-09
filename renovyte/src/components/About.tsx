"use client";

import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

const stats = [
  { value: "14", label: "Years" },
  { value: "80+", label: "Projects" },
  { value: "3", label: "Cities" },
];

export default function About() {
  return (
    <section id="about" className="bg-bg-dark py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-center">
          {/* Founder Portrait — 40% */}
          <ScrollReveal className="lg:col-span-2">
            <div className="relative">
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm">
                <Image
                  src="/images/founder.png"
                  alt="Studio founder"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
              {/* Decorative accent */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-2 border-accent/30 rounded-sm -z-10 hidden lg:block" />
            </div>
          </ScrollReveal>

          {/* Studio Story — 60% */}
          <ScrollReveal className="lg:col-span-3" delay={0.2}>
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-text-muted font-body mb-4">
                About Us
              </p>
              <h2 className="font-display text-text-primary text-4xl md:text-5xl font-light mb-8 leading-tight">
                Building with
                <br />
                <span className="italic text-accent">Intention.</span>
              </h2>

              {/* Pull Quote */}
              <blockquote className="font-display text-text-primary/80 text-xl md:text-2xl italic leading-relaxed mb-8 pl-6 border-l-2 border-accent">
                &ldquo;Architecture is the art of making space think.&rdquo;
              </blockquote>

              <div className="space-y-4 text-text-primary/60 font-body text-sm leading-relaxed">
                <p>
                  Renovyte was founded on a simple belief: every space has a
                  story waiting to be told. We don&apos;t just design buildings — we
                  craft environments that reflect the identity, ambitions, and
                  rhythms of the people who inhabit them.
                </p>
                <p>
                  As a founder-led studio, every project receives direct
                  principal involvement from concept through construction
                  administration. This ensures a coherent vision, uncompromised
                  detail, and the kind of design integrity that only comes from
                  singular creative leadership.
                </p>
                <p>
                  Our work spans residential, commercial, and institutional
                  projects — united by a commitment to material honesty,
                  spatial clarity, and the belief that architecture should
                  elevate the everyday.
                </p>
              </div>

              {/* Stats */}
              <div className="flex items-center gap-8 mt-10 pt-8 border-t border-border-subtle">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display text-text-primary text-3xl md:text-4xl font-light">
                      {stat.value}
                    </p>
                    <p className="text-[11px] uppercase tracking-[0.15em] text-text-muted font-body mt-1">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Link */}
              <a
                href="/about"
                className="inline-flex items-center gap-2 mt-8 text-[13px] uppercase tracking-[0.12em] text-accent font-body font-medium hover:text-accent-hover transition-colors duration-300 group"
              >
                Meet the Founder
                <span className="group-hover:translate-x-1 transition-transform duration-300">
                  →
                </span>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
