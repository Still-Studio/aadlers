import { ArrowUpRight } from "lucide-react";

interface AboutProps {
  theme: "dark" | "light";
}

export default function About({ theme }: AboutProps) {
  return (
    <section
      id="about"
      className="py-32 lg:py-40 overflow-hidden"
      style={{
        backgroundColor: theme === "dark" ? "#1A1A22" : "#FFFFFF",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-center">
          {/* Left — Bold statement (wider) */}
          <div className="lg:col-span-3">
            <span
              className="font-space text-xs uppercase tracking-widest mb-6 block"
              style={{ color: "#C8F135" }}
            >
              About Aadlers
            </span>
            <h2
              className="font-syne font-extrabold leading-tight"
              style={{
                fontSize: "clamp(2rem, 4.5vw, 3.5rem)",
                color: theme === "dark" ? "#F0EDE6" : "#1A1A22",
                letterSpacing: "-0.03em",
              }}
            >
              We don't just run campaigns.
              <br />
              <span className="text-[#C8F135]">We build brands</span> that
              outlast trends.
            </h2>

            {/* Decorative line */}
            <div
              className="w-16 h-1 rounded-full mt-8"
              style={{ backgroundColor: "#C8F135" }}
            />
          </div>

          {/* Right — Paragraph & CTA (narrower) */}
          <div className="lg:col-span-2">
            <p
              className="font-manrope font-light text-base leading-relaxed mb-4"
              style={{
                color:
                  theme === "dark"
                    ? "rgba(240,237,230,0.6)"
                    : "rgba(26,26,34,0.6)",
              }}
            >
              Founded in Hyderabad with a simple belief: great digital
              marketing is part strategy, part storytelling, and all
              execution. We combine creative intuition with analytical
              rigour to deliver work that actually moves the needle.
            </p>
            <p
              className="font-manrope font-light text-base leading-relaxed mb-8"
              style={{
                color:
                  theme === "dark"
                    ? "rgba(240,237,230,0.6)"
                    : "rgba(26,26,34,0.6)",
              }}
            >
              Our team of strategists, designers, and performance marketers
              are obsessed with one thing: your growth.
            </p>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document
                  .querySelector("#contact")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group inline-flex items-center gap-2 font-space font-semibold text-sm border-b-2 pb-0.5 transition-all duration-200"
              style={{
                color: theme === "dark" ? "#F0EDE6" : "#1A1A22",
                borderColor: "#C8F135",
              }}
            >
              Our Story
              <ArrowUpRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>

        {/* Values row */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20 pt-12 border-t"
          style={{
            borderColor:
              theme === "dark"
                ? "rgba(255,255,255,0.06)"
                : "rgba(0,0,0,0.06)",
          }}
        >
          {[
            { label: "Strategy First", desc: "Every campaign starts with a plan." },
            { label: "Creative Edge", desc: "Design that stands out in the feed." },
            { label: "Data Driven", desc: "Decisions backed by real numbers." },
            { label: "Hyderabad Roots", desc: "Local insight, global ambition." },
          ].map((val) => (
            <div key={val.label}>
              <div
                className="w-6 h-0.5 mb-4 rounded-full"
                style={{ backgroundColor: "#C8F135" }}
              />
              <h4
                className="font-syne font-bold text-sm mb-1"
                style={{ color: theme === "dark" ? "#F0EDE6" : "#1A1A22" }}
              >
                {val.label}
              </h4>
              <p
                className="font-manrope text-xs leading-relaxed"
                style={{
                  color:
                    theme === "dark"
                      ? "rgba(240,237,230,0.4)"
                      : "rgba(26,26,34,0.4)",
                }}
              >
                {val.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
