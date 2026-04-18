import { Instagram, Twitter, Linkedin } from "lucide-react";

interface FooterProps {
  theme: "dark" | "light";
}

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Footer({ theme }: FooterProps) {
  const isDark = theme === "dark";

  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      className="py-12 border-t"
      style={{
        backgroundColor: isDark ? "#1A1A22" : "#FFFFFF",
        borderColor: isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Wordmark */}
          <div>
            <a
              href="/"
              className="font-syne font-extrabold text-2xl tracking-tight"
              style={{ color: isDark ? "#F0EDE6" : "#1A1A22" }}
            >
              aadlers
              <span className="text-[#C8F135]">.</span>
            </a>
            <p
              className="font-manrope text-xs mt-1"
              style={{
                color: isDark
                  ? "rgba(240,237,230,0.35)"
                  : "rgba(26,26,34,0.35)",
              }}
            >
              Hyderabad's creative performance agency.
            </p>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap gap-6">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="font-space text-xs uppercase tracking-wider transition-colors duration-200 hover:text-[#C8F135]"
                style={{
                  color: isDark
                    ? "rgba(240,237,230,0.45)"
                    : "rgba(26,26,34,0.45)",
                }}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Social */}
          <div className="flex items-center gap-3">
            {[
              { icon: Instagram, href: "#", label: "Instagram" },
              { icon: Twitter, href: "#", label: "Twitter" },
              { icon: Linkedin, href: "#", label: "LinkedIn" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110 hover:text-[#C8F135]"
                style={{
                  backgroundColor: isDark
                    ? "rgba(255,255,255,0.06)"
                    : "rgba(0,0,0,0.04)",
                  color: isDark
                    ? "rgba(240,237,230,0.5)"
                    : "rgba(26,26,34,0.5)",
                }}
              >
                <Icon size={14} strokeWidth={1.8} />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col md:flex-row items-start md:items-center justify-between gap-2 mt-10 pt-6 border-t"
          style={{
            borderColor: isDark
              ? "rgba(255,255,255,0.06)"
              : "rgba(0,0,0,0.06)",
          }}
        >
          <p
            className="font-manrope text-xs"
            style={{
              color: isDark
                ? "rgba(240,237,230,0.3)"
                : "rgba(26,26,34,0.3)",
            }}
          >
            © {new Date().getFullYear()} Aadlers Digital Agency. All rights
            reserved.
          </p>
          <p
            className="font-space text-xs uppercase tracking-widest"
            style={{ color: "#C8F135", opacity: 0.7 }}
          >
            Made in Hyderabad ✦
          </p>
        </div>
      </div>
    </footer>
  );
}
