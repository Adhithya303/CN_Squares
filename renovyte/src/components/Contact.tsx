"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";
import ScrollReveal from "./ScrollReveal";
import Button from "./Button";

interface FormData {
  name: string;
  email: string;
  projectType: string;
  message: string;
}

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    console.log("Form submitted:", data);
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="bg-bg-dark py-24 md:py-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left — Contact Info */}
          <ScrollReveal>
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-text-muted font-body mb-4">
                Get In Touch
              </p>
              <h2 className="font-display text-text-primary text-4xl md:text-5xl font-light mb-8 leading-tight">
                Let&apos;s Build
                <br />
                <span className="italic text-accent">Something.</span>
              </h2>

              <div className="space-y-6 text-text-primary/60 font-body text-sm">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.15em] text-text-muted mb-1">
                    Studio
                  </p>
                  <p>142 West 26th Street, Suite 4A</p>
                  <p>New York, NY 10001</p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.15em] text-text-muted mb-1">
                    Email
                  </p>
                  <a
                    href="mailto:hello@renovyte.studio"
                    className="hover:text-accent transition-colors duration-300"
                  >
                    hello@renovyte.studio
                  </a>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.15em] text-text-muted mb-1">
                    Phone
                  </p>
                  <a
                    href="tel:+12125551234"
                    className="hover:text-accent transition-colors duration-300"
                  >
                    +1 (212) 555-1234
                  </a>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.15em] text-text-muted mb-1">
                    Social
                  </p>
                  <div className="flex gap-4 mt-2">
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-accent transition-colors duration-300"
                    >
                      Instagram
                    </a>
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-accent transition-colors duration-300"
                    >
                      LinkedIn
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right — Enquiry Form */}
          <ScrollReveal delay={0.2}>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              <div>
                <input
                  {...register("name", { required: "Name is required" })}
                  placeholder="Your Name"
                  className="input-underline"
                />
                {errors.name && (
                  <p className="text-red-400 text-[12px] mt-1 font-body">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <input
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Invalid email address",
                    },
                  })}
                  placeholder="Email Address"
                  className="input-underline"
                />
                {errors.email && (
                  <p className="text-red-400 text-[12px] mt-1 font-body">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <select
                  {...register("projectType", {
                    required: "Please select a project type",
                  })}
                  className="input-underline appearance-none cursor-pointer"
                  defaultValue=""
                >
                  <option value="" disabled className="bg-bg-dark">
                    Project Type
                  </option>
                  <option value="residential" className="bg-bg-dark">
                    Residential
                  </option>
                  <option value="commercial" className="bg-bg-dark">
                    Commercial
                  </option>
                  <option value="institutional" className="bg-bg-dark">
                    Institutional
                  </option>
                  <option value="renovation" className="bg-bg-dark">
                    Renovation
                  </option>
                  <option value="consultation" className="bg-bg-dark">
                    Consultation
                  </option>
                </select>
                {errors.projectType && (
                  <p className="text-red-400 text-[12px] mt-1 font-body">
                    {errors.projectType.message}
                  </p>
                )}
              </div>

              <div>
                <textarea
                  {...register("message", {
                    required: "Please tell us about your project",
                  })}
                  placeholder="Tell Us About Your Project"
                  rows={4}
                  className="input-underline resize-none"
                />
                {errors.message && (
                  <p className="text-red-400 text-[12px] mt-1 font-body">
                    {errors.message.message}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                variant="primary"
                arrow="topRight"
                fullWidth
              >
                {submitted ? "Message Sent ✓" : "Send Enquiry"}
              </Button>

              {submitted && (
                <p className="text-accent text-sm font-body text-center">
                  Thank you! We&apos;ll be in touch within 24 hours.
                </p>
              )}
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
