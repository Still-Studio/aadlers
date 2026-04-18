interface StatsProps {
  theme: "dark" | "light";
}

const stats = [
  { num: "50+", label: "Happy Clients", sub: "Across industries" },
  { num: "3+", label: "Years Active", sub: "Since 2021" },
  { num: "120+", label: "Campaigns Run", sub: "Delivered on time" },
  { num: "∞", label: "Hyderabad & Beyond", sub: "Global reach" },
];

export default function Stats({ theme }: StatsProps) {
  return (
    <section
      className="py-16"
      style={{
        backgroundColor:
          theme === "dark" ? "#1A1A22" : "#FFFFFF",
        borderTop: `1px solid ${
          theme === "dark" ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)"
        }`,
        borderBottom: `1px solid ${
          theme === "dark" ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)"
        }`,
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0">
          {stats.map((stat, i) => (
            <div
              key={stat.num}
              className="text-center lg:px-8 flex flex-col items-center"
              style={{
                borderRight: i < stats.length - 1 ? `1px solid ${theme === "dark" ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)"}` : "none",
              }}
            >
              <div
                className="font-syne font-extrabold mb-1"
                style={{
                  fontSize: "clamp(2.5rem, 5vw, 3.5rem)",
                  color: "#C8F135",
                  letterSpacing: "-0.03em",
                  lineHeight: 1,
                }}
              >
                {stat.num}
              </div>
              <div
                className="font-syne font-semibold text-sm mb-1"
                style={{ color: theme === "dark" ? "#F0EDE6" : "#1A1A22" }}
              >
                {stat.label}
              </div>
              <div
                className="font-space text-xs uppercase tracking-widest"
                style={{
                  color:
                    theme === "dark"
                      ? "rgba(240,237,230,0.35)"
                      : "rgba(26,26,34,0.35)",
                }}
              >
                {stat.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
