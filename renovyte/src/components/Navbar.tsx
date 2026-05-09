"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Button from "./Button";

const navLinks = [
  { label: "SERVICES", href: "/#services" },
  { label: "PROJECTS", href: "/portfolio" },
  { label: "ABOUT US", href: "/about" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-bg-dark/95 backdrop-blur-md border-b border-border-subtle">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 h-[72px] md:h-[72px] flex items-center justify-between">
          {/* Hamburger — mobile only */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5 relative z-50 cursor-pointer"
            aria-label="Toggle menu"
          >
            <motion.span
              animate={
                mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }
              }
              className="block w-6 h-[1.5px] bg-text-primary origin-center"
              transition={{ duration: 0.3 }}
            />
            <motion.span
              animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
              className="block w-6 h-[1.5px] bg-text-primary"
              transition={{ duration: 0.2 }}
            />
            <motion.span
              animate={
                mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }
              }
              className="block w-6 h-[1.5px] bg-text-primary origin-center"
              transition={{ duration: 0.3 }}
            />
          </button>

          {/* Logo — centered */}
          <Link
            href="/"
            className="absolute left-1/2 -translate-x-1/2 flex items-center"
          >
            <motion.div
              className="font-display text-text-primary font-semibold overflow-hidden whitespace-nowrap"
              animate={{
                fontSize: scrolled ? "26px" : "28px",
              }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <AnimatePresence mode="wait">
                {scrolled ? (
                  <motion.span
                    key="full"
                    initial={{ opacity: 0, width: 0, letterSpacing: "0em" }}
                    animate={{
                      opacity: 1,
                      width: "auto",
                      letterSpacing: "0.04em",
                    }}
                    exit={{ opacity: 0, width: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="inline-block"
                  >
                    Renovyte.
                  </motion.span>
                ) : (
                  <motion.span
                    key="mono"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="inline-block"
                  >
                    R.
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.div>
          </Link>

          {/* Desktop Nav Links + CTA */}
          <div className="hidden md:flex items-center gap-10 ml-auto">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href.startsWith("/#") && pathname === "/");
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className="group relative text-[13px] uppercase tracking-[0.1em] text-text-primary/70 hover:text-text-primary transition-colors duration-300 font-body font-medium"
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-[1.5px] bg-accent transition-transform duration-300 origin-left ${
                      isActive ? "w-full scale-x-100" : "w-full scale-x-0"
                    } group-hover:scale-x-100`}
                  />
                </Link>
              );
            })}
            <Button href="/contact" variant="primary" arrow="topRight">
              Get a Quote
            </Button>
          </div>

          {/* Mobile CTA */}
          <div className="md:hidden">
            <Button
              href="/contact"
              variant="primary"
              arrow="topRight"
              className="!px-4 !py-2.5 !text-[11px]"
            >
              Quote
            </Button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.35, ease: "easeOut" }}
            className="fixed inset-0 z-40 bg-bg-dark flex flex-col items-center justify-center gap-10"
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.08 }}
              >
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-text-primary font-display text-3xl tracking-wide hover:text-accent transition-colors duration-300"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
            >
              <Button
                href="/contact"
                variant="primary"
                arrow="topRight"
                onClick={() => setMobileOpen(false)}
              >
                Get a Quote
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
