import { useEffect, useRef } from "react";
import "./Story.css";

function Story() {
  const observerRef = useRef(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "50px" },
    );

    const elements = document.querySelectorAll(".story-section .animate-in");
    elements.forEach((el) => observerRef.current.observe(el));

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  return (
    <section
      className="section-spacer story-section"
      style={{ background: "white" }}
    >
      <div className="container">
        <div className="story-grid">
          <div className="image-wrapper animate-in">
            <img src="/_DSC9959.JPG.jpeg" alt="Love" loading="lazy" />
          </div>
          <div className="story-content">
            <span className="script text-reveal">Our Journey</span>
            <h2
              className="text-reveal"
              style={{
                fontSize: "3rem",
                marginBottom: "20px",
                color: "var(--accent-red)",
              }}
            >
              Two Hearts, One Soul
            </h2>
            <p
              className="text-reveal"
              style={{
                fontSize: "1.1rem",
                lineHeight: "1.8",
                color: "#666",
              }}
            >
              From the very first moment to this beautiful day, our journey has
              been nothing short of magic. We didn't just fall in love; we
              walked into it together, step by step, hand in hand.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Story;
