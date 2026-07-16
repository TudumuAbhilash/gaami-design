import { motion } from 'framer-motion';
import { HiArrowRight, HiOutlineHome, HiOutlineOfficeBuilding, HiOutlineSparkles } from 'react-icons/hi';
import { Link } from 'react-router-dom';
import './ServicesPreview.css';

const services = [
  {
    number: '01',
    title: 'Residential Interiors',
    description: 'Complete homes shaped around the way you want to live, from planning and palettes to final styling.',
    icon: HiOutlineHome,
  },
  {
    number: '02',
    title: 'Commercial Spaces',
    description: 'Distinctive workplaces and hospitality environments that bring your brand and people together.',
    icon: HiOutlineOfficeBuilding,
  },
  {
    number: '03',
    title: 'Styling & Renovation',
    description: 'Focused interventions that refresh what you have and uncover the full potential of a space.',
    icon: HiOutlineSparkles,
  },
];

function ServicesPreview() {
  return (
    <section className="services-preview section" aria-labelledby="services-preview-title">
      <div className="container">
        <div className="services-preview__heading">
          <div>
            <p className="eyebrow">What we do</p>
            <h2 id="services-preview-title">Design support from vision to lived-in.</h2>
          </div>
          <Link className="text-link" to="/services">View all services <HiArrowRight aria-hidden="true" /></Link>
        </div>

        <div className="services-preview__grid">
          {services.map(({ number, title, description, icon: Icon }, index) => (
            <motion.article
              className="service-card"
              key={title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
            >
              <div className="service-card__top"><span>{number}</span><Icon aria-hidden="true" /></div>
              <h3>{title}</h3>
              <p>{description}</p>
              <Link to="/services" className="service-card__link" aria-label={`Learn more about ${title}`}>
                Learn more <HiArrowRight aria-hidden="true" />
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesPreview;
