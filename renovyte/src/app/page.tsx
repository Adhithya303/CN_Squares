import Hero from "@/components/Hero";
import Services from "@/components/Services";
import FeaturedProject from "@/components/FeaturedProject";
import PortfolioGrid from "@/components/PortfolioGrid";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <FeaturedProject />
      <PortfolioGrid limit={4} />
      <About />
      <Testimonials />
      <Contact />
    </>
  );
}
