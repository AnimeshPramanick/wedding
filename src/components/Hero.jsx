import { useEffect } from "react";
import "./Hero.css";

function Hero() {
  useEffect(() => {
    // Simple fade-in on load
    const heroElements = document.querySelectorAll(".hero .fade-in-element");
    heroElements.forEach((el, index) => {
      setTimeout(() => {
        el.classList.add("visible");
      }, index * 200);
    });

    // Lightweight parallax with requestAnimationFrame
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrolled = window.pageYOffset;
          const parallax = document.getElementById("hero-parallax");
          if (parallax && scrolled < window.innerHeight) {
            parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="hero">
      <div className="hero-bg-wrapper" id="hero-parallax">
        <div className="hero-bg"></div>
      </div>
      <div className="hero-text-overlay">
        <div className="container">
          <span className="script fade-in-element">The Wedding Of</span>
          <h1 className="fade-in-element">Subhasish & Sonia</h1>
          <p
            className="fade-in-element"
            style={{
              letterSpacing: "3px",
              textTransform: "uppercase",
              fontSize: "0.9rem",
            }}
          >
            Forever Starts Here
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
