import { useState, useEffect } from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import MarqueeStrip from "./MarqueeStrip";
import Services from "./Services";
import Stats from "./Stats";
import Portfolio from "./Portfolio";
import About from "./About";
import Contact from "./Contact";
import Footer from "./Footer";

type Theme = "dark" | "light";

function Home() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div
      className="min-h-screen"
      style={{
        backgroundColor: theme === "dark" ? "#0E0E12" : "#F5F2EC",
        color: theme === "dark" ? "#F0EDE6" : "#1A1A22",
        transition: "background-color 0.35s ease, color 0.35s ease",
      }}
    >
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <Hero theme={theme} />
      <MarqueeStrip theme={theme} />
      <Services theme={theme} />
      <Stats theme={theme} />
      <MarqueeStrip theme={theme} />
      <Portfolio theme={theme} />
      <About theme={theme} />
      <Contact theme={theme} />
      <Footer theme={theme} />
    </div>
  );
}

export default Home;
