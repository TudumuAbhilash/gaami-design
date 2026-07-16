import { useState } from "react";
import "./PortfolioGallery.css";

const projects = [
  {
    category: "Residential",
    title: "Luxury Villa",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80",
  },
  {
    category: "Kitchen",
    title: "Modern Kitchen",
    image:
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80",
  },
  {
    category: "Living",
    title: "Elegant Living Room",
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?w=800&q=80",
  },
  {
    category: "Commercial",
    title: "Office Space",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&q=80",
  },
  {
    category: "Bedroom",
    title: "Minimal Bedroom",
    image:
      "https://images.unsplash.com/photo-1505693416388-c55ca6824574?w=800&q=80",
  },
  {
    category: "Residential",
    title: "Luxury Apartment",
    image:
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
  },
];

function PortfolioGallery() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? projects
      : projects.filter((p) => p.category === active);

  return (
    <section className="portfolio section">
      <div className="container">
        <div className="portfolio-filter">
          {["All", "Residential", "Commercial", "Kitchen", "Living", "Bedroom"].map(
            (item) => (
              <button
                key={item}
                className={active === item ? "active" : ""}
                onClick={() => setActive(item)}
              >
                {item}
              </button>
            )
          )}
        </div>

        <div className="portfolio-grid">
          {filtered.map((project, index) => (
            <div className="portfolio-card" key={index}>
              <img src={project.image} alt={project.title} />

              <div className="portfolio-overlay">
                <span>{project.category}</span>
                <h3>{project.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PortfolioGallery;