"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import { projects, categories, type Category } from "@/data/projects";

interface PortfolioGridProps {
  limit?: number;
  showHeader?: boolean;
}

export default function PortfolioGrid({
  limit,
  showHeader = true,
}: PortfolioGridProps) {
  const [activeFilter, setActiveFilter] = useState<Category>("all");

  const filtered =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  const displayed = limit ? filtered.slice(0, limit) : filtered;

  return (
    <section id="portfolio" className="bg-bg-cream py-24 md:py-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {showHeader && (
          <ScrollReveal>
            <div className="text-center mb-12">
              <p className="text-[11px] uppercase tracking-[0.2em] text-text-muted font-body mb-4">
                Selected Work
              </p>
              <h2 className="font-display text-text-dark text-4xl md:text-5xl font-light">
                Our Projects
              </h2>
            </div>
          </ScrollReveal>
        )}

        {/* Filter Bar */}
        <ScrollReveal delay={0.1}>
          <div className="flex flex-wrap justify-center gap-3 mb-14">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-5 py-2 rounded-full text-[12px] uppercase tracking-[0.1em] font-body font-medium transition-all duration-300 cursor-pointer ${
                  activeFilter === cat
                    ? "bg-accent text-text-primary"
                    : "bg-transparent border border-text-dark/20 text-text-dark/60 hover:border-accent hover:text-accent"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {displayed.map((project, i) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className={`${
                  i === 0 ? "md:row-span-2" : ""
                }`}
              >
                <Link
                  href={`/portfolio/${project.slug}`}
                  className="group block relative overflow-hidden rounded-sm"
                >
                  <div
                    className={`relative w-full overflow-hidden ${
                      i === 0 ? "aspect-[3/4]" : "aspect-[4/3]"
                    }`}
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-bg-dark/0 group-hover:bg-bg-dark/60 transition-all duration-500 flex items-end p-6 md:p-8">
                      <div className="translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                        <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.1em] text-text-muted font-body mb-2">
                          <span>{project.location}</span>
                          <span className="w-1 h-1 rounded-full bg-accent" />
                          <span>{project.year}</span>
                          <span className="w-1 h-1 rounded-full bg-accent" />
                          <span>{project.category}</span>
                        </div>
                        <h3 className="font-display text-text-primary text-xl md:text-2xl">
                          {project.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  {/* Title below card */}
                  <div className="mt-3 mb-2">
                    <p className="text-[12px] uppercase tracking-[0.08em] text-text-dark/80 font-body group-hover:text-accent transition-colors duration-300">
                      {project.title}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View All CTA */}
        {limit && (
          <ScrollReveal delay={0.2}>
            <div className="text-center mt-14">
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 text-[13px] uppercase tracking-[0.12em] text-accent font-body font-medium hover:text-accent-hover transition-colors duration-300 group"
              >
                View All Projects
                <span className="group-hover:translate-x-1 transition-transform duration-300">
                  →
                </span>
              </Link>
            </div>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}
