const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function SiteFooter() {
  return (
    <footer
      style={{
        backgroundColor: "var(--surface)",
        borderTop: "1px solid var(--border)",
        color: "var(--text-primary)",
      }}
      className="relative z-10 w-full"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          {/* Left: Identity & Tagline */}
          <div className="space-y-2.5 text-left">
            <h3
              style={{ color: "var(--text-primary)" }}
              className="text-lg font-semibold tracking-tight sm:text-xl"
            >
              Rabbah Abdulwahid Mussa
            </h3>
            <p
              style={{ color: "var(--accent)" }}
              className="text-xs font-medium uppercase tracking-[0.2em]"
            >
              Aspiring Cybersecurity Professional
            </p>
            <p
              style={{ color: "var(--text-secondary)" }}
              className="max-w-md pt-1 text-sm leading-relaxed"
            >
              Securing information. Solving challenges. Growing through
              technology.
            </p>
          </div>

          {/* Right: Quick Links */}
          <nav aria-label="Footer navigation">
            <p
              style={{ color: "var(--text-primary)" }}
              className="mb-3 text-xs font-semibold uppercase tracking-[0.2em]"
            >
              Quick Links
            </p>
            <ul className="grid grid-cols-2 gap-x-10 gap-y-2.5 sm:grid-cols-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    style={{ color: "var(--text-secondary)" }}
                    className="text-sm transition-colors hover:text-(--accent)"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div
          style={{ borderTop: "1px solid var(--border)" }}
          className="mt-10 pt-6"
        >
          <p
            style={{ color: "var(--text-secondary)" }}
            className="text-center text-xs"
          >
            &copy; {new Date().getFullYear()} Rabbah Abdulwahid Mussa. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
