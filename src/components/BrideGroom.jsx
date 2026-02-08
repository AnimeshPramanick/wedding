import { useEffect, useRef } from "react";
import "./BrideGroom.css";

function BrideGroom() {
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

    const elements = document.querySelectorAll(".couple-intro .animate-in");
    elements.forEach((el) => observerRef.current.observe(el));

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  return (
    <section className="couple-intro">
      <div className="container">
        <div className="couple-grid">
          <div className="couple-card animate-in bride-card">
            <div className="couple-photo">
              <img
                src="/bride-portrait.jpg"
                alt="Sonia - The Bride"
                loading="lazy"
              />
            </div>
            <div className="couple-info">
              <span className="couple-role script">The Bride</span>
              <h3 className="couple-name">Sonia</h3>
              <p className="couple-desc">Radiant, graceful, and full of life</p>
            </div>
          </div>

          <div className="couple-card animate-in groom-card">
            <div className="couple-photo">
              <img
                src="/_T8A7132.JPG"
                alt="Subhasish - The Groom"
                loading="lazy"
              />
            </div>
            <div className="couple-info">
              <span className="couple-role script">The Groom</span>
              <h3 className="couple-name">Subhasish</h3>
              <p className="couple-desc">Strong, caring, and devoted</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BrideGroom;
