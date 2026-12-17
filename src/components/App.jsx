import { useEffect } from "react";
import Navbar from "./Nav";
import Hero from "./Hero";
import Work from "./Work";
import About from "./About";
import Contact from "./Contact";

function App() {
  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.dataset.visible = String(entry.isIntersecting);
        });
      },
      { threshold: 0.12 },
    );

    document.documentElement.classList.add("motion-ready");
    document.querySelectorAll("[data-reveal]").forEach((element) => {
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("motion-ready");
    };
  }, []);

  return (
    <>
      <Navbar />
      <Hero />
      <Work />
      <About />
      <Contact />
    </>
  );
}

export default App;
