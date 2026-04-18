import { useState, useEffect } from "react";
import { Sun, Moon, Menu, X } from "lucide-react";

interface NavbarProps {
  theme: "dark" | "light";
  onToggleTheme: () => void;
}

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? theme === "dark"
            ? "bg-[#0E0E12]/80 backdrop-blur-xl border-b border-white/5 shadow-2xl"
            : "bg-[#F5F2EC]/80 backdrop-blur-xl border-b border-black/5 shadow-md"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Wordmark */}
        <a
          href="/"
          className="font-syne font-800 text-xl tracking-tight"
          style={{ fontWeight: 800 }}
        >
          <span
            className={
              theme === "dark" ? "text-[#F0EDE6]" : "text-[#1A1A22]"
            }
          >
            aadlers
          </span>
          <span className="text-[#C8F135]">.</span>
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleNavClick(link.href)}
                className={`font-space text-sm font-medium tracking-wide transition-colors duration-200 hover:text-[#C8F135] ${
                  theme === "dark"
                    ? "text-[#F0EDE6]/70"
                    : "text-[#1A1A22]/60"
                }`}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Right side */}
        <div className="flex items-center gap-4">
          {/* Theme Toggle */}
          <button
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 ${
              theme === "dark"
                ? "bg-white/10 hover:bg-white/15 text-[#F0EDE6]"
                : "bg-black/8 hover:bg-black/12 text-[#1A1A22]"
            }`}
          >
            {theme === "dark" ? (
              <Sun size={16} strokeWidth={2} />
            ) : (
              <Moon size={16} strokeWidth={2} />
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`md:hidden w-9 h-9 flex items-center justify-center rounded-full transition-colors ${
              theme === "dark"
                ? "bg-white/10 text-[#F0EDE6]"
                : "bg-black/8 text-[#1A1A22]"
            }`}
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          className={`md:hidden border-t px-6 py-4 ${
            theme === "dark"
              ? "bg-[#0E0E12]/95 backdrop-blur-xl border-white/5"
              : "bg-[#F5F2EC]/95 backdrop-blur-xl border-black/5"
          }`}
        >
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => handleNavClick(link.href)}
                  className={`font-space text-sm font-medium tracking-wide transition-colors hover:text-[#C8F135] w-full text-left ${
                    theme === "dark"
                      ? "text-[#F0EDE6]/70"
                      : "text-[#1A1A22]/60"
                  }`}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
