import { motion } from 'framer-motion';
import './PageHero.css';

function PageHero({ eyebrow, title, description, image, imageAlt }) {
  return (
    <section className="page-hero" aria-labelledby="page-hero-title">
      <img className="page-hero__image" src={image} alt={imageAlt} fetchPriority="high" />
      <div className="page-hero__overlay" />
      <div className="container page-hero__content">
        <motion.p className="eyebrow page-hero__eyebrow" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>{eyebrow}</motion.p>
        <motion.h1 id="page-hero-title" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.1 }}>{title}</motion.h1>
        <motion.p className="page-hero__description" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.2 }}>{description}</motion.p>
      </div>
    </section>
  );
}

export default PageHero;
