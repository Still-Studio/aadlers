import { useEffect, useRef } from "react";

interface PortfolioProps {
  theme: "dark" | "light";
}

const projects = [
  {
    id: 1,
    name: "Krishnapatnam",
    category: "Authentic Telugu Kitchen Branding",
    desc: "An immersive brand experience for a regional restaurant chain, blending traditional Telugu culture with modern design to create a unique dining atmosphere.",
    gradient: "linear-gradient(135deg, #C8F135 0%, #4ade80 50%, #0ea5e9 100%)",
    year: "2026",
    image: "/src/images/Kp1.jpeg",
  },
  {
    id: 2,
    name: "MasaMara",
    category: "Restaurant Branding & Digital Campaign",
    desc: "MasaMara's rebranding and digital campaign led to a 40% increase in foot traffic and a 25% boost in online reservations within the first quarter post-launch.",
    gradient: "linear-gradient(135deg, #a855f7 0%, #6366f1 50%, #C8F135 100%)",
    year: "2026",
    image: "/src/images/vish2.jpeg",
  },
  {
    id: 3,
    name: "Artisanal Co.",
    category: "Web Design & SEO",
    desc: "E-commerce redesign + SEO overhaul resulting in 180% organic traffic growth in 6 months.",
    gradient: "linear-gradient(135deg, #f97316 0%, #ef4444 50%, #C8F135 100%)",
    year: "2023",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
  },
];

interface ProjectCardProps {
  project: (typeof projects)[0];
  theme: "dark" | "light";
  index: number;
}

function ProjectCard({ project, theme, index }: ProjectCardProps) {
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!imageRef.current) return;
      const rect = imageRef.current.getBoundingClientRect();
      const center = rect.top + rect.height / 2 - window.innerHeight / 2;
      if (imageRef.current) {
        imageRef.current.style.backgroundPositionY = `calc(50% + ${center * 0.08}px)`;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`group flex flex-col ${
        index % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"
      } gap-0 rounded-2xl overflow-hidden`}
      style={{
        backgroundColor: theme === "dark" ? "#1A1A22" : "#FFFFFF",
        border: `1px solid ${
          theme === "dark" ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)"
        }`,
        boxShadow:
          theme === "dark"
            ? "0 8px 40px rgba(0,0,0,0.3)"
            : "0 8px 40px rgba(0,0,0,0.08)",
      }}
    >
      {/* Image */}
      <div className="relative overflow-hidden md:w-1/2 min-h-[260px] md:min-h-[360px]">
        <div
          ref={imageRef}
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
          style={{
            backgroundImage: `url(${project.image})`,
          }}
        />
        {/* Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              theme === "dark"
                ? "rgba(14,14,18,0.3)"
                : "rgba(245,242,236,0.1)",
          }}
        />
        {/* Category badge */}
        <div className="absolute top-4 left-4">
          <span
            className="font-space text-xs font-medium px-3 py-1.5 rounded-full"
            style={{
              backgroundColor: "rgba(200,241,53,0.9)",
              color: "#1A1A22",
            }}
          >
            {project.category}
          </span>
        </div>
        {/* Year */}
        <div className="absolute bottom-4 right-4">
          <span
            className="font-space text-xs tracking-widest"
            style={{ color: "rgba(255,255,255,0.6)" }}
          >
            {project.year}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="md:w-1/2 p-8 md:p-10 flex flex-col justify-center">
        <span
          className="font-space text-xs uppercase tracking-widest mb-3 block"
          style={{ color: "#C8F135" }}
        >
          Featured Project
        </span>
        <h3
          className="font-syne font-bold mb-4"
          style={{
            fontSize: "clamp(1.5rem, 2.5vw, 2rem)",
            color: theme === "dark" ? "#F0EDE6" : "#1A1A22",
            letterSpacing: "-0.02em",
          }}
        >
          {project.name}
        </h3>
        <p
          className="font-manrope text-sm leading-relaxed mb-8"
          style={{
            color:
              theme === "dark"
                ? "rgba(240,237,230,0.5)"
                : "rgba(26,26,34,0.55)",
          }}
        >
          {project.desc}
        </p>
        <div>
          <span
            className="font-space text-sm font-medium group-hover:gap-3 transition-all flex items-center gap-2"
            style={{ color: "#C8F135" }}
          >
            View Case Study
            <span className="transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Portfolio({ theme }: PortfolioProps) {
  return (
    <section
      id="work"
      className="py-32 lg:py-40"
      style={{
        backgroundColor: theme === "dark" ? "#0E0E12" : "#F5F2EC",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16">
          <span
            className="font-space text-xs uppercase tracking-widest mb-4 block"
            style={{ color: "#C8F135" }}
          >
            Our Work
          </span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2
              className="font-syne font-extrabold leading-tight"
              style={{
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                color: theme === "dark" ? "#F0EDE6" : "#1A1A22",
                letterSpacing: "-0.02em",
              }}
            >
              Selected Projects
            </h2>
            <p
              className="font-manrope text-sm max-w-xs leading-relaxed"
              style={{
                color:
                  theme === "dark"
                    ? "rgba(240,237,230,0.45)"
                    : "rgba(26,26,34,0.45)",
              }}
            >
              A curated look at campaigns, brands, and digital products we've
              helped build.
            </p>
          </div>
        </div>

        {/* Projects */}
        <div className="flex flex-col gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} theme={theme} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
