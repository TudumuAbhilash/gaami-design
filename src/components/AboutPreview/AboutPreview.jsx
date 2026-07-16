import { motion } from 'framer-motion';
import { HiArrowRight } from 'react-icons/hi';
import { Link } from 'react-router-dom';
import './AboutPreview.css';

function AboutPreview() {
  return (
    <section className="about-preview section" aria-labelledby="about-preview-title">
      <div className="container about-preview__grid">
        <motion.div
          className="about-preview__images"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
        >
          <img
            className="about-preview__main-image"
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=85"
            alt="Quiet modern living room with textured neutral furnishings"
            loading="lazy"
          />
          <div className="about-preview__badge" aria-label="Thoughtful spaces, beautifully lived">
            <span>Thoughtful spaces</span>
            <span>Beautifully lived</span>
          </div>
        </motion.div>

        <motion.div
          className="about-preview__content"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, delay: 0.12 }}
        >
          <p className="eyebrow">Our point of view</p>
          <h2 id="about-preview-title">Interiors that feel as considered as they look.</h2>
          <p>
            GAAMI DESIGN shapes homes around the rhythms of the people who live in them. Our work balances quiet luxury with practical intelligence, creating rooms that are personal, lasting and easy to inhabit.
          </p>
          <p>
            From the first conversation to the finishing touch, every choice is guided by material honesty, proportion and a deep respect for your everyday life.
          </p>
          <Link className="text-link" to="/about">Discover our studio <HiArrowRight aria-hidden="true" /></Link>
        </motion.div>
      </div>
    </section>
  );
}

export default AboutPreview;
