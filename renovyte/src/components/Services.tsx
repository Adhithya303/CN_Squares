"use client";

import ScrollReveal from "./ScrollReveal";
import { services } from "@/data/services";

export default function Services() {
  return (
    <section
      id="services"
      className="bg-bg-cream py-24 md:py-32"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-[11px] uppercase tracking-[0.2em] text-text-muted font-body mb-4">
              What We Do
            </p>
            <h2 className="font-display text-text-dark text-4xl md:text-5xl font-light">
              Our Services
            </h2>
          </div>
        </ScrollReveal>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {services.map((service, i) => (
            <ScrollReveal key={service.title} delay={i * 0.15}>
              <div className="group pt-6 border-t-2 border-accent">
                {/* Icon */}
                <div className="w-12 h-12 mb-5 text-accent">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-8 h-8"
                  >
                    <path d={service.icon} />
                  </svg>
                </div>

                {/* Title */}
                <h3 className="font-display text-text-dark text-xl md:text-[22px] mb-3 group-hover:text-accent transition-colors duration-300">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="font-body text-text-muted text-sm leading-relaxed">
                  {service.description}
                </p>

                {/* Separator */}
                <div className="mt-6 h-px bg-text-dark/10" />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
