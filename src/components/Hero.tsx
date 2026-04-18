import { useEffect, useRef } from "react";

interface HeroProps {
  theme: "dark" | "light";
}

export default function Hero({ theme }: HeroProps) {
  const bgRef = useRef<HTMLDivElement>(null);
  const shapeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (bgRef.current) {
        bgRef.current.style.transform = `translateY(${scrollY * 0.3}px)`;
      }
      if (shapeRef.current) {
        shapeRef.current.style.transform = `translateY(${scrollY * 0.5}px)`;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCTAClick = () => {
    const el = document.querySelector("#contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        backgroundColor: theme === "dark" ? "#0E0E12" : "#F5F2EC",
      }}
    >
      {/* Parallax background layer */}
      <div
        ref={bgRef}
        className="absolute inset-0 pointer-events-none will-change-transform"
        style={{ top: "-10%", height: "120%" }}
      >
        {/* Gradient mesh */}
        <div
          className="absolute inset-0"
          style={{
            background:
              theme === "dark"
                ? "radial-gradient(ellipse 80% 60% at 50% -20%, rgba(200,241,53,0.12) 0%, transparent 70%), radial-gradient(ellipse 60% 50% at 80% 120%, rgba(100,80,200,0.08) 0%, transparent 70%)"
                : "radial-gradient(ellipse 80% 60% at 50% -20%, rgba(200,241,53,0.2) 0%, transparent 70%), radial-gradient(ellipse 60% 50% at 80% 120%, rgba(200,180,100,0.12) 0%, transparent 70%)",
          }}
        />
        {/* Noise texture */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
            opacity: 0.035,
          }}
        />
      </div>

      {/* Parallax shapes layer */}
      <div
        ref={shapeRef}
        className="absolute inset-0 pointer-events-none will-change-transform"
        style={{ top: "-10%", height: "120%" }}
      >
        <div
          className="absolute rounded-full blur-3xl"
          style={{
            width: "500px",
            height: "500px",
            top: "10%",
            right: "-10%",
            background:
              theme === "dark"
                ? "rgba(200,241,53,0.05)"
                : "rgba(200,241,53,0.15)",
          }}
        />
        <div
          className="absolute rounded-full blur-3xl"
          style={{
            width: "400px",
            height: "400px",
            bottom: "10%",
            left: "-8%",
            background:
              theme === "dark"
                ? "rgba(80,60,200,0.06)"
                : "rgba(80,60,200,0.04)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-10 w-full">
        <div className="max-w-4xl">
          {/* Tag */}
          <div className="inline-flex items-center gap-2 mb-8">
            <span
              className="font-space text-xs font-medium tracking-widest uppercase px-3 py-1.5 rounded-full border"
              style={{
                color: "#C8F135",
                borderColor: "rgba(200,241,53,0.3)",
                backgroundColor:
                  theme === "dark"
                    ? "rgba(200,241,53,0.06)"
                    : "rgba(200,241,53,0.1)",
              }}
            >
              Digital Agency · Hyderabad
            </span>
          </div>

          {/* Headline */}
          <h1
            className="font-syne font-extrabold leading-none mb-6"
            style={{
              fontSize: "clamp(3rem, 8vw, 7rem)",
              color: theme === "dark" ? "#F0EDE6" : "#1A1A22",
              letterSpacing: "-0.03em",
            }}
          >
            We Build
            <br />
            <span className="text-[#C8F135]">Digital</span>
            <br />
            That Grows.
          </h1>

          {/* Subheadline */}
          <p
            className="font-manrope font-light text-lg md:text-xl mb-10 max-w-xl leading-relaxed"
            style={{
              color:
                theme === "dark"
                  ? "rgba(240,237,230,0.55)"
                  : "rgba(26,26,34,0.55)",
            }}
          >
            Hyderabad's creative performance agency — turning brands into
            market leaders through SEO, social, and strategic design.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <button
              onClick={handleCTAClick}
              className="btn-shimmer relative inline-flex items-center gap-2 px-7 py-4 rounded-full font-space font-semibold text-sm tracking-wide transition-all duration-300 hover:scale-105 active:scale-95"
              style={{
                backgroundColor: "#C8F135",
                color: "#1A1A22",
                boxShadow: "0 0 30px rgba(200,241,53,0.25)",
              }}
            >
              Let's Build Something
              <span className="text-base">→</span>
            </button>

            <button
              onClick={() => {
                const el = document.querySelector("#work");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full font-space font-medium text-sm tracking-wide border transition-all duration-300 hover:scale-105"
              style={{
                borderColor:
                  theme === "dark"
                    ? "rgba(240,237,230,0.15)"
                    : "rgba(26,26,34,0.15)",
                color: theme === "dark" ? "#F0EDE6" : "#1A1A22",
              }}
            >
              See Our Work
            </button>
          </div>
        </div>

        {/* Bottom stats teaser */}
        <div
          className="flex flex-wrap gap-8 mt-20 pt-8 border-t"
          style={{
            borderColor:
              theme === "dark"
                ? "rgba(240,237,230,0.08)"
                : "rgba(26,26,34,0.08)",
          }}
        >
          {[
            { num: "50+", label: "Clients" },
            { num: "3+", label: "Years" },
            { num: "∞", label: "Ambition" },
          ].map((stat) => (
            <div key={stat.label}>
              <div
                className="font-syne font-bold text-2xl"
                style={{ color: "#C8F135" }}
              >
                {stat.num}
              </div>
              <div
                className="font-space text-xs uppercase tracking-widest mt-0.5"
                style={{
                  color:
                    theme === "dark"
                      ? "rgba(240,237,230,0.4)"
                      : "rgba(26,26,34,0.4)",
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce"
        style={{
          color:
            theme === "dark"
              ? "rgba(240,237,230,0.3)"
              : "rgba(26,26,34,0.3)",
        }}
      >
        <span className="font-space text-xs tracking-widest uppercase">
          Scroll
        </span>
        <div className="w-px h-8 bg-current opacity-40" />
      </div>
    </section>
  );
}
