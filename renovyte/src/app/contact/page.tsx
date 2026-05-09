import type { Metadata } from "next";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact — Renovyte",
  description:
    "Get in touch with Renovyte. Tell us about your project and let's start building something extraordinary.",
};

export default function ContactPage() {
  return (
    <div className="pt-[72px]">
      <Contact />
    </div>
  );
}
