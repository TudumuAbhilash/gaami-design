import "./ServiceGrid.css";
import {
  FaHome,
  FaCouch,
  FaBuilding,
  FaPaintRoller,
  FaLightbulb,
  FaRulerCombined,
  FaLeaf,
} from "react-icons/fa";

const services = [
  {
    icon: <FaHome />,
    title: "Residential Interiors",
    description: "Luxury interiors for apartments, villas and independent homes.",
  },
  {
    icon: <FaCouch />,
    title: "Modular Kitchen",
    description: "Beautiful, functional kitchens designed for modern living.",
  },
  {
    icon: <FaBuilding />,
    title: "Commercial Spaces",
    description: "Creative office and retail interiors that enhance productivity.",
  },
  {
    icon: <FaCouch />,
    title: "Furniture Design",
    description: "Custom furniture tailored to your lifestyle and space.",
  },
  {
    icon: <FaPaintRoller />,
    title: "Renovation",
    description: "Complete home renovation with premium finishes.",
  },
  {
    icon: <FaLightbulb />,
    title: "Lighting Design",
    description: "Thoughtful lighting solutions to enhance every room.",
  },
  {
    icon: <FaRulerCombined />,
    title: "Space Planning",
    description: "Smart layouts that maximize comfort and functionality.",
  },
  {
    icon: <FaLeaf />,
    title: "Landscape Design",
    description: "Elegant outdoor environments that complement your interiors.",
  },
];

function ServiceGrid() {
  return (
    <section className="service-grid section">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">OUR EXPERTISE</p>
          <h2>Everything your dream space needs.</h2>
        </div>

        <div className="service-grid-wrapper">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServiceGrid;