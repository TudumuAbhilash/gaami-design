import { motion } from 'framer-motion';
import { HiArrowRight } from 'react-icons/hi';
import { Link } from 'react-router-dom';
import './FeaturedProjects.css';

const projects = [
  {
    title: 'The Calm House',
    location: 'Bengaluru · Residence',
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85',
    className: 'featured-project--large',
  },
  {
    title: 'Noor Apartment',
    location: 'Mumbai · Residence',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=85',
    className: 'featured-project--small',
  },
  {
    title: 'The Oak Edit',
    location: 'Pune · Residence',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85',
    className: 'featured-project--small',
  },
];

function FeaturedProjects() {
  return (
    <section className="featured-projects section" aria-labelledby="featured-projects-title">
      <div className="container">
        <div className="featured-projects__heading">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 id="featured-projects-title">Spaces with a point of view.</h2>
          </div>
          <p>Every project begins with a distinct story. These are a few interiors that show how that story takes shape.</p>
        </div>

        <div className="featured-projects__grid">
          {projects.map(({ title, location, image, className }, index) => (
            <motion.article
              className={`featured-project ${className}`}
              key={title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: index * 0.1 }}
            >
              <Link to="/portfolio" className="featured-project__image-link" aria-label={`View ${title} project`}>
                <img src={image} alt={`${title} interior project`} loading="lazy" />
                <span className="featured-project__view">View project <HiArrowRight aria-hidden="true" /></span>
              </Link>
              <div className="featured-project__meta">
                <h3>{title}</h3>
                <p>{location}</p>
              </div>
            </motion.article>
          ))}
        </div>
        <Link className="featured-projects__all text-link" to="/portfolio">View full portfolio <HiArrowRight aria-hidden="true" /></Link>
      </div>
    </section>
  );
}

export default FeaturedProjects;
