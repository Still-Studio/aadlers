import { useState } from "react";
import { MapPin, Mail, Twitter, Instagram, Linkedin, Check, Loader2 } from "lucide-react";

interface ContactProps {
  theme: "dark" | "light";
}

type FormState = "idle" | "loading" | "success" | "error";

export default function Contact({ theme }: ContactProps) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [formState, setFormState] = useState<FormState>("idle");
  const [focused, setFocused] = useState<string | null>(null);

  const isDark = theme === "dark";

  const inputStyle = (field: string) => ({
    backgroundColor: isDark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.03)",
    color: isDark ? "#F0EDE6" : "#1A1A22",
    border: `1px solid ${
      focused === field
        ? "#C8F135"
        : isDark
        ? "rgba(255,255,255,0.1)"
        : "rgba(0,0,0,0.1)"
    }`,
    outline: "none",
    transition: "border-color 0.25s ease, box-shadow 0.25s ease",
    boxShadow: focused === field ? "0 0 0 3px rgba(200,241,53,0.12)" : "none",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("loading");
    // Simulate submission
    await new Promise((r) => setTimeout(r, 1800));
    setFormState("success");
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setFormState("idle"), 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section
      id="contact"
      className="py-32 lg:py-40"
      style={{
        backgroundColor: isDark ? "#0E0E12" : "#F5F2EC",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16">
          <span
            className="font-space text-xs uppercase tracking-widest mb-4 block"
            style={{ color: "#C8F135" }}
          >
            Get In Touch
          </span>
          <h2
            className="font-syne font-extrabold"
            style={{
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              color: isDark ? "#F0EDE6" : "#1A1A22",
              letterSpacing: "-0.02em",
            }}
          >
            Let's Start Something
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Form */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div>
                <label
                  className="font-space text-xs uppercase tracking-widest mb-2 block"
                  style={{
                    color: isDark
                      ? "rgba(240,237,230,0.45)"
                      : "rgba(26,26,34,0.45)",
                  }}
                >
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  onFocus={() => setFocused("name")}
                  onBlur={() => setFocused(null)}
                  placeholder="Arjun Sharma"
                  className="w-full px-4 py-3.5 rounded-xl font-manrope text-sm"
                  style={{
                    ...inputStyle("name"),
                    caretColor: "#C8F135",
                  }}
                />
              </div>

              {/* Email */}
              <div>
                <label
                  className="font-space text-xs uppercase tracking-widest mb-2 block"
                  style={{
                    color: isDark
                      ? "rgba(240,237,230,0.45)"
                      : "rgba(26,26,34,0.45)",
                  }}
                >
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  onFocus={() => setFocused("email")}
                  onBlur={() => setFocused(null)}
                  placeholder="arjun@company.com"
                  className="w-full px-4 py-3.5 rounded-xl font-manrope text-sm"
                  style={{
                    ...inputStyle("email"),
                    caretColor: "#C8F135",
                  }}
                />
              </div>

              {/* Message */}
              <div>
                <label
                  className="font-space text-xs uppercase tracking-widest mb-2 block"
                  style={{
                    color: isDark
                      ? "rgba(240,237,230,0.45)"
                      : "rgba(26,26,34,0.45)",
                  }}
                >
                  Message
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  onFocus={() => setFocused("message")}
                  onBlur={() => setFocused(null)}
                  placeholder="Tell us about your project..."
                  className="w-full px-4 py-3.5 rounded-xl font-manrope text-sm resize-none"
                  style={{
                    ...inputStyle("message"),
                    caretColor: "#C8F135",
                  }}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={formState === "loading" || formState === "success"}
                className="btn-shimmer w-full py-4 rounded-xl font-space font-semibold text-sm tracking-wide flex items-center justify-center gap-2 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-80"
                style={{
                  backgroundColor:
                    formState === "success" ? "#4ade80" : "#C8F135",
                  color: "#1A1A22",
                  boxShadow:
                    formState === "success"
                      ? "0 0 24px rgba(74,222,128,0.3)"
                      : "0 0 24px rgba(200,241,53,0.2)",
                }}
              >
                {formState === "loading" ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Sending…
                  </>
                ) : formState === "success" ? (
                  <>
                    <Check size={16} />
                    Message Sent!
                  </>
                ) : (
                  "Send Message →"
                )}
              </button>
            </form>
          </div>

          {/* Info */}
          <div className="lg:col-span-2 flex flex-col gap-10">
            {/* Address */}
            <div>
              <div
                className="flex items-center gap-2 mb-3"
                style={{ color: "#C8F135" }}
              >
                <MapPin size={16} />
                <span className="font-space text-xs uppercase tracking-widest">
                  Location
                </span>
              </div>
              <p
                className="font-manrope text-sm leading-relaxed"
                style={{
                  color: isDark
                    ? "rgba(240,237,230,0.6)"
                    : "rgba(26,26,34,0.6)",
                }}
              >
                Aadlers Digital Agency
                <br />
                Jubilee Hills, Road No. 36
                <br />
                Hyderabad, Telangana — 500033
              </p>
            </div>

            {/* Email */}
            <div>
              <div
                className="flex items-center gap-2 mb-3"
                style={{ color: "#C8F135" }}
              >
                <Mail size={16} />
                <span className="font-space text-xs uppercase tracking-widest">
                  Email
                </span>
              </div>
              <a
                href="mailto:hello@aadlers.com"
                className="font-manrope text-sm transition-colors duration-200 hover:text-[#C8F135]"
                style={{
                  color: isDark
                    ? "rgba(240,237,230,0.6)"
                    : "rgba(26,26,34,0.6)",
                }}
              >
                hello@aadlers.com
              </a>
            </div>

            {/* Social links */}
            <div>
              <p
                className="font-space text-xs uppercase tracking-widest mb-4"
                style={{
                  color: isDark
                    ? "rgba(240,237,230,0.35)"
                    : "rgba(26,26,34,0.35)",
                }}
              >
                Follow us
              </p>
              <div className="flex items-center gap-3">
                {[
                  { icon: Instagram, href: "#", label: "Instagram" },
                  { icon: Twitter, href: "#", label: "Twitter / X" },
                  { icon: Linkedin, href: "#", label: "LinkedIn" },
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110"
                    style={{
                      backgroundColor: isDark
                        ? "rgba(255,255,255,0.06)"
                        : "rgba(0,0,0,0.05)",
                      color: isDark
                        ? "rgba(240,237,230,0.55)"
                        : "rgba(26,26,34,0.55)",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.backgroundColor =
                        "rgba(200,241,53,0.15)";
                      (e.currentTarget as HTMLElement).style.color = "#C8F135";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.backgroundColor =
                        isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)";
                      (e.currentTarget as HTMLElement).style.color = isDark
                        ? "rgba(240,237,230,0.55)"
                        : "rgba(26,26,34,0.55)";
                    }}
                  >
                    <Icon size={16} strokeWidth={1.8} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
