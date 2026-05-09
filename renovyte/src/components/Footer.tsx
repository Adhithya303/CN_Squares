import Link from "next/link";

const footerLinks = [
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const socialLinks = [
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: "M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 01-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 017.8 2zm-.2 2A3.6 3.6 0 004 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 003.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 110 2.5 1.25 1.25 0 010-2.5zM12 7a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6z",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 2a2 2 0 110 4 2 2 0 010-4z",
  },
  {
    label: "Twitter",
    href: "https://twitter.com",
    icon: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  },
];

export default function Footer() {
  return (
    <footer className="bg-footer-bg text-text-primary">
      {/* Main Footer */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
          {/* Logo */}
          <div>
            <Link
              href="/"
              className="font-display text-2xl font-semibold tracking-wide hover:text-accent transition-colors duration-300"
            >
              Renovyte.
            </Link>
            <p className="mt-4 text-text-muted text-sm leading-relaxed max-w-xs">
              Boutique architecture studio crafting spaces that speak. Based in
              New York, building worldwide.
            </p>
          </div>

          {/* Nav Links */}
          <div className="flex flex-col items-start md:items-center gap-4">
            <p className="text-[11px] uppercase tracking-[0.15em] text-text-muted mb-2">
              Navigation
            </p>
            {footerLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm text-text-primary/70 hover:text-accent transition-colors duration-300"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Social */}
          <div className="flex flex-col items-start md:items-end gap-4">
            <p className="text-[11px] uppercase tracking-[0.15em] text-text-muted mb-2">
              Connect
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full border border-text-primary/10 flex items-center justify-center hover:border-accent hover:text-accent transition-all duration-300"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-4 h-4"
                    fill="currentColor"
                  >
                    <path d={social.icon} />
                  </svg>
                </a>
              ))}
            </div>
            <p className="text-sm text-text-muted mt-2">
              hello@renovyte.studio
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border-subtle">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[12px] text-text-muted">
            © 2025 Renovyte. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="#"
              className="text-[12px] text-text-muted hover:text-text-primary transition-colors duration-300"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="text-[12px] text-text-muted hover:text-text-primary transition-colors duration-300"
            >
              Legal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
