import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found — Renovyte" };
  return {
    title: `${project.title} — Renovyte`,
    description: project.brief,
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  // Find related projects (same category, excluding current)
  const related = projects
    .filter((p) => p.category === project.category && p.slug !== project.slug)
    .slice(0, 2);

  return (
    <div className="pt-[72px]">
      {/* Hero Image */}
      <section className="relative w-full h-[50vh] md:h-[70vh] overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/80 via-bg-dark/20 to-transparent" />

        {/* Back Navigation */}
        <div className="absolute top-6 left-6 md:left-10 z-10">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.12em] text-text-primary/70 hover:text-text-primary font-body transition-colors duration-300"
          >
            <span>←</span>
            All Projects
          </Link>
        </div>

        {/* Project Title Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
          <div className="max-w-[1400px] mx-auto">
            <div className="flex items-center gap-3 text-[12px] uppercase tracking-[0.1em] text-text-muted font-body mb-3">
              <span>{project.location}</span>
              <span className="w-1 h-1 rounded-full bg-accent" />
              <span>{project.year}</span>
              <span className="w-1 h-1 rounded-full bg-accent" />
              <span>{project.category}</span>
            </div>
            <h1 className="font-display text-text-primary text-4xl md:text-6xl font-light">
              {project.title}
            </h1>
          </div>
        </div>
      </section>

      {/* Project Content */}
      <section className="bg-bg-cream py-16 md:py-24">
        <div className="max-w-[900px] mx-auto px-6 md:px-10">
          {/* Brief */}
          <p className="font-display text-text-dark text-xl md:text-2xl italic leading-relaxed mb-8 pb-8 border-b border-text-dark/10">
            {project.brief}
          </p>

          {/* Description */}
          <div className="font-body text-text-dark/70 text-base leading-[1.8] space-y-6">
            {project.description.split(". ").reduce((acc: string[][], sentence, i) => {
              const paragraphIndex = Math.floor(i / 3);
              if (!acc[paragraphIndex]) acc[paragraphIndex] = [];
              acc[paragraphIndex].push(sentence);
              return acc;
            }, []).map((sentences, i) => (
              <p key={i}>{sentences.join(". ")}{sentences[sentences.length - 1].endsWith(".") ? "" : "."}</p>
            ))}
          </div>

          {/* Project Details */}
          <div className="mt-12 pt-8 border-t border-text-dark/10 grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.15em] text-text-muted font-body mb-1">
                Location
              </p>
              <p className="font-body text-text-dark text-sm">
                {project.location}
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.15em] text-text-muted font-body mb-1">
                Year
              </p>
              <p className="font-body text-text-dark text-sm">
                {project.year}
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.15em] text-text-muted font-body mb-1">
                Category
              </p>
              <p className="font-body text-text-dark text-sm capitalize">
                {project.category}
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.15em] text-text-muted font-body mb-1">
                Status
              </p>
              <p className="font-body text-text-dark text-sm">Completed</p>
            </div>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      {related.length > 0 && (
        <section className="bg-bg-dark py-16 md:py-24">
          <div className="max-w-[1400px] mx-auto px-6 md:px-10">
            <p className="text-[11px] uppercase tracking-[0.2em] text-text-muted font-body mb-8 text-center">
              Related Projects
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  href={`/portfolio/${p.slug}`}
                  className="group block relative overflow-hidden rounded-sm"
                >
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-bg-dark/40 group-hover:bg-bg-dark/20 transition-colors duration-500" />
                    <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6">
                      <p className="font-display text-text-primary text-xl md:text-2xl">
                        {p.title}
                      </p>
                      <p className="text-[12px] text-text-muted font-body mt-1">
                        {p.location} · {p.year}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
