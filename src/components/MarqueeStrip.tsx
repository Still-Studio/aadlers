interface MarqueeProps {
  theme: "dark" | "light";
}

const items = [
  "SEO",
  "Branding",
  "Social Media",
  "Performance Marketing",
  "Web Design",
  "Content Strategy",
  "Growth Hacking",
  "Email Marketing",
  "UI/UX Design",
  "Analytics",
];

export default function Marquee({ theme }: MarqueeProps) {
  const doubled = [...items, ...items];

  return (
    <div
      className="py-5 overflow-hidden marquee-wrapper border-y"
      style={{
        backgroundColor:
          theme === "dark" ? "rgba(200,241,53,0.04)" : "rgba(200,241,53,0.08)",
        borderColor:
          theme === "dark"
            ? "rgba(200,241,53,0.1)"
            : "rgba(143,184,0,0.2)",
      }}
    >
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center">
            <span
              className="font-space font-medium text-sm tracking-widest uppercase whitespace-nowrap px-6"
              style={{
                color:
                  theme === "dark"
                    ? "rgba(240,237,230,0.55)"
                    : "rgba(26,26,34,0.55)",
              }}
            >
              {item}
            </span>
            <span
              className="text-[#C8F135] text-lg"
              style={{ marginRight: "4px" }}
            >
              ·
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
