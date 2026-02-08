import { useEffect, useRef } from "react";
import "./Moments.css";

const moments = [
  {
    image: "/_T8A7127.JPG.jpeg",
    title: "Sacred",
    heading: "Promises Kept",
    description:
      "Ancient mantras, fire as witness, and a vow for seven lifetimes.",
  },
  {
    image: "/_DSC9963.JPG.jpeg",
    title: "Union",
    heading: "Forever Us",
    description: "Tied together by the garland of love and respect.",
  },
];

function Moments() {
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

    const elements = document.querySelectorAll(".moment-row .animate-in");
    elements.forEach((el) => observerRef.current.observe(el));

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  return (
    <section className="section-spacer">
      <div className="container">
        {moments.map((moment, index) => (
          <div key={index} className="moment-row">
            <div className="moment-visual animate-in">
              <img src={moment.image} alt={moment.heading} loading="lazy" />
            </div>
            <div className="moment-text animate-in">
              <span className="script text-reveal">{moment.title}</span>
              <h3
                className="text-reveal"
                style={{
                  fontSize: "2.5rem",
                  color: "var(--accent-red)",
                }}
              >
                {moment.heading}
              </h3>
              <p className="text-reveal">{moment.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Moments;
