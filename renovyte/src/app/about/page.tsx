import type { Metadata } from "next";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
import Button from "@/components/Button";

export const metadata: Metadata = {
  title: "About — Renovyte",
  description:
    "Meet the founder and learn the story behind Renovyte — a boutique architecture studio crafting spaces with intention.",
};

const timeline = [
  { year: "2011", event: "Studio founded in Brooklyn, NY" },
  { year: "2014", event: "First major residential commission — Beacon Hill House" },
  { year: "2017", event: "Expanded to commercial & institutional projects" },
  { year: "2019", event: "AIA Emerging Firm of the Year nomination" },
  { year: "2021", event: "Opened Chicago satellite office" },
  { year: "2023", event: "80+ completed projects milestone" },
  { year: "2024", event: "Meridian Tower wins Excellence in Design Award" },
];

const values = [
  {
    title: "Material Honesty",
    description:
      "We let materials speak for themselves — exposing structure, celebrating craft, avoiding superficial decoration.",
  },
  {
    title: "Spatial Clarity",
    description:
      "Every room has a purpose. Every transition is intentional. We design buildings that are intuitive to inhabit.",
  },
  {
    title: "Environmental Stewardship",
    description:
      "Sustainable design isn't an add-on — it's a foundation. We pursue LEED certification and low-carbon construction as standard practice.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-[72px]">
      {/* Hero Section */}
      <section className="relative bg-bg-dark py-24 md:py-36 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal>
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-text-muted font-body mb-4">
                  Our Story
                </p>
                <h1 className="font-display text-text-primary text-5xl md:text-6xl font-light leading-tight mb-8">
                  Architecture
                  <br />
                  <span className="italic text-accent">With Soul.</span>
                </h1>
                <div className="space-y-4 text-text-primary/60 font-body text-sm leading-relaxed">
                  <p>
                    Renovyte began in a converted warehouse in Williamsburg — a
                    single desk, a set of drafting tools, and an unwavering
                    belief that architecture should be personal, not
                    institutional.
                  </p>
                  <p>
                    Over fourteen years, that conviction has guided us through
                    80+ projects across three cities: from intimate residential
                    renovations to landmark commercial towers. Each project is
                    treated as a collaboration between client vision and design
                    expertise — never a formula, always a conversation.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm">
                <Image
                  src="/images/founder.png"
                  alt="Studio founder in architectural setting"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-bg-dark/80 to-transparent">
                  <p className="font-display text-text-primary text-lg">
                    Studio Founder
                  </p>
                  <p className="font-body text-text-muted text-sm">
                    Principal Architect, FAIA
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-bg-cream py-24 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="text-[11px] uppercase tracking-[0.2em] text-text-muted font-body mb-4">
                Philosophy
              </p>
              <h2 className="font-display text-text-dark text-4xl md:text-5xl font-light">
                Our Values
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {values.map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 0.12}>
                <div className="pt-6 border-t-2 border-accent">
                  <h3 className="font-display text-text-dark text-xl mb-3">
                    {v.title}
                  </h3>
                  <p className="font-body text-text-muted text-sm leading-relaxed">
                    {v.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-bg-dark py-24 md:py-32">
        <div className="max-w-[900px] mx-auto px-6 md:px-10">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="text-[11px] uppercase tracking-[0.2em] text-text-muted font-body mb-4">
                Milestones
              </p>
              <h2 className="font-display text-text-primary text-4xl md:text-5xl font-light">
                Our Journey
              </h2>
            </div>
          </ScrollReveal>

          <div className="space-y-0">
            {timeline.map((item, i) => (
              <ScrollReveal key={item.year} delay={i * 0.08}>
                <div className="flex items-start gap-6 md:gap-10 py-6 border-b border-border-subtle">
                  <span className="font-display text-accent text-2xl md:text-3xl font-light min-w-[80px]">
                    {item.year}
                  </span>
                  <p className="font-body text-text-primary/60 text-sm leading-relaxed pt-2">
                    {item.event}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="bg-accent py-16 md:py-20">
        <div className="max-w-[900px] mx-auto px-6 md:px-10 text-center">
          <h3 className="font-display text-text-primary text-3xl md:text-4xl font-light mb-6">
            Ready to start your project?
          </h3>
          <Button href="/contact" variant="outline" arrow="topRight">
            Get a Quote
          </Button>
        </div>
      </section>
    </div>
  );
}
