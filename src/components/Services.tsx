import { Search, Share2, TrendingUp, Palette, Globe, FileText } from "lucide-react";

interface ServicesProps {
  theme: "dark" | "light";
}

const services = [
  {
    icon: Search,
    title: "SEO",
    description:
      "Dominate search rankings with data-driven optimization strategies that drive organic traffic and lasting visibility.",
    size: "large",
    accent: "#C8F135",
  },
  {
    icon: Share2,
    title: "Social Media",
    description:
      "Build communities, spark conversations, and grow your brand's social footprint across every platform.",
    size: "normal",
    accent: "#C8F135",
  },
  {
    icon: TrendingUp,
    title: "Performance Ads",
    description:
      "ROI-focused paid campaigns across Google, Meta, and beyond — every rupee tracked, every click optimized.",
    size: "normal",
    accent: "#C8F135",
  },
  {
    icon: Palette,
    title: "Branding",
    description:
      "Identity systems that resonate. From logo to language, we build brands that people remember and trust.",
    size: "normal",
    accent: "#C8F135",
  },
  {
    icon: Globe,
    title: "Web Design",
    description:
      "Conversion-optimized websites and landing pages built to impress and perform.",
    size: "normal",
    accent: "#C8F135",
  },
  {
    icon: FileText,
    title: "Content Strategy",
    description:
      "Editorial planning, copywriting, and storytelling that connects your brand voice to real audiences.",
    size: "normal",
    accent: "#C8F135",
  },
];

interface ServiceCardProps {
  icon: React.ElementType;
  title: string;
  description: string;
  theme: "dark" | "light";
  large?: boolean;
}

function ServiceCard({ icon: Icon, title, description, theme, large }: ServiceCardProps) {
  return (
    <div
      className={`group relative rounded-2xl p-6 md:p-8 cursor-default transition-all duration-300 ${
        large ? "md:col-span-2" : ""
      }`}
      style={{
        backgroundColor:
          theme === "dark" ? "#1A1A22" : "#FFFFFF",
        border: `1px solid ${
          theme === "dark" ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)"
        }`,
        boxShadow:
          theme === "dark"
            ? "0 4px 24px rgba(0,0,0,0.3)"
            : "0 4px 24px rgba(0,0,0,0.06)",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget;
        el.style.transform = "translateY(-6px)";
        el.style.boxShadow =
          theme === "dark"
            ? "0 20px 48px rgba(0,0,0,0.5), 0 0 0 1px rgba(200,241,53,0.25)"
            : "0 20px 48px rgba(0,0,0,0.12), 0 0 0 1px rgba(143,184,0,0.35)";
        el.style.borderColor = "rgba(200,241,53,0.4)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget;
        el.style.transform = "translateY(0)";
        el.style.boxShadow =
          theme === "dark"
            ? "0 4px 24px rgba(0,0,0,0.3)"
            : "0 4px 24px rgba(0,0,0,0.06)";
        el.style.borderColor =
          theme === "dark" ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)";
      }}
    >
      {/* Icon */}
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-colors duration-300"
        style={{
          backgroundColor: "rgba(200,241,53,0.1)",
        }}
      >
        <Icon size={22} className="text-[#C8F135]" strokeWidth={1.8} />
      </div>

      <h3
        className="font-syne font-bold text-xl mb-3"
        style={{ color: theme === "dark" ? "#F0EDE6" : "#1A1A22" }}
      >
        {title}
      </h3>
      <p
        className="font-manrope font-light text-sm leading-relaxed"
        style={{
          color:
            theme === "dark"
              ? "rgba(240,237,230,0.5)"
              : "rgba(26,26,34,0.55)",
        }}
      >
        {description}
      </p>

      {/* Corner accent */}
      <div
        className="absolute bottom-6 right-6 w-6 h-6 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
        style={{ backgroundColor: "rgba(200,241,53,0.15)" }}
      >
        <span className="text-[#C8F135] text-xs">→</span>
      </div>
    </div>
  );
}

export default function Services({ theme }: ServicesProps) {
  return (
    <section
      id="services"
      className="py-32 lg:py-40"
      style={{
        backgroundColor: theme === "dark" ? "#0E0E12" : "#F5F2EC",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <span
              className="font-space text-xs uppercase tracking-widest mb-4 block"
              style={{ color: "#C8F135" }}
            >
              What We Do
            </span>
            <h2
              className="font-syne font-extrabold leading-tight"
              style={{
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                color: theme === "dark" ? "#F0EDE6" : "#1A1A22",
                letterSpacing: "-0.02em",
              }}
            >
              Our Services
            </h2>
          </div>
          <p
            className="font-manrope text-sm md:text-base max-w-sm leading-relaxed"
            style={{
              color:
                theme === "dark"
                  ? "rgba(240,237,230,0.45)"
                  : "rgba(26,26,34,0.45)",
            }}
          >
            A full-stack creative and performance team, dedicated to making
            your brand impossible to ignore.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service, i) => (
            <ServiceCard
              key={service.title}
              icon={service.icon}
              title={service.title}
              description={service.description}
              theme={theme}
              large={i === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
