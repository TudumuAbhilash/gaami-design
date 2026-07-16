import { motion } from 'framer-motion';
import { HiArrowRight } from 'react-icons/hi';
import { Link } from 'react-router-dom';
import './ContactCta.css';

function ContactCta() {
  return (
    <section className="contact-cta" aria-labelledby="contact-cta-title">
      <img className="contact-cta__image" src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1800&q=85" alt="Elegant contemporary interior with warm natural light" loading="lazy" />
      <div className="contact-cta__overlay" />
      <motion.div
        className="contact-cta__content container"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65 }}
      >
        <p className="eyebrow">Let’s create something lasting</p>
        <h2 id="contact-cta-title">Your next chapter deserves a beautiful setting.</h2>
        <p>Tell us about your space, your ideas and the life you want to build within it.</p>
        <Link className="contact-cta__button" to="/contact">Start a conversation <HiArrowRight aria-hidden="true" /></Link>
      </motion.div>
    </section>
  );
}

export default ContactCta;
