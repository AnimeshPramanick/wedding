import { useEffect, useRef, useState } from "react";
import "./Gallery.css";

const images = [
  {
    src: "/_DSC9936 (1).JPG.jpeg",
    animation: "fade-up",
    size: "large",
    position: "top",
  },
  {
    src: "/_DSC9970.JPG.jpeg",
    animation: "pop",
    size: "medium",
    position: "center",
  },
  {
    src: "/_DSC9922.JPG.jpeg",
    animation: "slide-left",
    size: "small",
    position: "bottom",
  },
  {
    src: "/_DSC9965.JPG.jpeg",
    animation: "fade-up",
    size: "medium",
    position: "top",
  },
  {
    src: "/_DSC9939.JPG.jpeg",
    animation: "slide-right",
    size: "large",
    position: "center",
  },
  {
    src: "/_DSC9946.JPG.jpeg",
    animation: "pop",
    size: "small",
    position: "floating",
  },
  {
    src: "/_T8A7127.JPG.jpeg",
    animation: "slide-left",
    size: "large",
    position: "floating",
  },
  {
    src: "/_T8A7128.JPG.jpeg",
    animation: "slide-right",
    size: "small",
    position: "top",
  },
  {
    src: "/_T8A7291.JPG.jpeg",
    animation: "pop",
    size: "medium",
    position: "center",
  },
];

function Gallery() {
  const observerRef = useRef(null);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    // Use Intersection Observer for better performance
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "50px",
      },
    );

    const items = document.querySelectorAll(".gallery-item");
    items.forEach((item) => observerRef.current.observe(item));

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  return (
    <section className="section-spacer" style={{ background: "white" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "80px" }}>
          <h2 className="text-reveal" style={{ fontSize: "3rem" }}>
            Captured Memories
          </h2>
        </div>
        <div className="gallery-unique">
          {images.map((item, index) => (
            <div
              key={index}
              className={`gallery-item ${item.animation} ${item.size} ${item.position}`}
              style={{ animationDelay: `${index * 0.15}s` }}
              onClick={() => setSelectedImage(item.src)}
            >
              <img src={item.src} alt={`Memory ${index + 1}`} loading="lazy" />
            </div>
          ))}
        </div>
      </div>

      {/* Modal for enlarged image */}
      {selectedImage && (
        <div className="image-modal" onClick={() => setSelectedImage(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setSelectedImage(null)}
            >
              &times;
            </button>
            <img src={selectedImage} alt="Enlarged" />
          </div>
        </div>
      )}
    </section>
  );
}

export default Gallery;
