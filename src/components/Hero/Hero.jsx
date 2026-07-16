import { motion } from 'framer-motion';
import { HiArrowRight } from 'react-icons/hi';
import { Link } from 'react-router-dom';
import './Hero.css';

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__image-wrap" aria-hidden="true">
        <img className="hero__image" src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85" alt="" fetchPriority="high" />
      </div>
      <div className="hero__overlay" />
      <div className="hero__content container">
        <motion.p className="eyebrow hero__eyebrow" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.1 }}>Interior design studio · India</motion.p>
        <motion.h1 id="hero-title" initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.18 }}>Designed around <em>your life.</em></motion.h1>
        <motion.p className="hero__description" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.32 }}>We create enduring interiors where thoughtful detail, warm materiality and effortless living meet.</motion.p>
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.44 }}>
          <Link className="hero__link" to="/portfolio">Explore our work <HiArrowRight aria-hidden="true" /></Link>
        </motion.div>
      </div>
      <motion.div className="hero__caption" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 0.65 }}><span>01</span><span>Residential interiors</span></motion.div>
    </section>
  );
}

export default Hero;
