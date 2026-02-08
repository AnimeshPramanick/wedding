import { useEffect } from "react";
import Lenis from "lenis";
import Hero from "./components/Hero";
import BrideGroom from "./components/BrideGroom";
import Story from "./components/Story";
import Moments from "./components/Moments";
import Gallery from "./components/Gallery";
import Message from "./components/Message";
import Footer from "./components/Footer";
import Cursor from "./components/Cursor";
import "./App.css";

function App() {
  useEffect(() => {
    // Initialize smooth scroll with optimized settings
    const lenis = new Lenis({
      duration: 1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: "vertical",
      smooth: true,
      smoothTouch: false, // Disable on touch for better mobile performance
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Lightweight text reveal with Intersection Observer
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
          }
        });
      },
      { threshold: 0.1, rootMargin: "50px" },
    );

    const textReveals = document.querySelectorAll(".text-reveal");
    textReveals.forEach((text) => observer.observe(text));

    return () => {
      lenis.destroy();
      observer.disconnect();
    };
  }, []);

  return (
    <div className="App">
      <Cursor />
      <Hero />
      <BrideGroom />
      <Story />
      <Moments />
      <Gallery />
      <Message />
      <Footer />
    </div>
  );
}

export default App;
