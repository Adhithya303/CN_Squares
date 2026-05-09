"use client";

import Image from "next/image";
import ScrollReveal from "./ScrollReveal";
import Button from "./Button";
import { projects } from "@/data/projects";

export default function FeaturedProject() {
  const featured = projects.find((p) => p.featured) || projects[0];

  return (
    <section className="bg-bg-cream py-16 md:py-24">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 md:gap-12 items-center">
            {/* Image — 60% */}
            <div className="lg:col-span-3 relative aspect-[4/3] overflow-hidden rounded-sm group">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>

            {/* Content — 40% */}
            <div className="lg:col-span-2 flex flex-col gap-4">
              <p className="text-[11px] uppercase tracking-[0.2em] text-text-muted font-body">
                Featured Project
              </p>
              <h3 className="font-display text-text-dark text-3xl md:text-4xl font-light leading-tight">
                {featured.title}
              </h3>
              <div className="flex items-center gap-3 text-[12px] uppercase tracking-[0.1em] text-text-muted font-body">
                <span>{featured.location}</span>
                <span className="w-1 h-1 rounded-full bg-accent" />
                <span>{featured.year}</span>
                <span className="w-1 h-1 rounded-full bg-accent" />
                <span>{featured.category}</span>
              </div>
              <p className="font-body text-text-muted text-sm leading-relaxed mt-2">
                {featured.brief}
              </p>
              <div className="mt-4">
                <Button
                  href={`/portfolio/${featured.slug}`}
                  variant="dark"
                  arrow="right"
                >
                  View Project
                </Button>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
