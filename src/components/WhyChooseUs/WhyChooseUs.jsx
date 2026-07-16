import { motion } from 'framer-motion';
import { HiCheck } from 'react-icons/hi';
import './WhyChooseUs.css';

const reasons = [
  { title: 'Designed for you', description: 'No templates or one-size-fits-all decisions—just spaces that reflect your life and your taste.' },
  { title: 'Detailed by nature', description: 'We consider the whole picture, then give the smallest details the attention they deserve.' },
  { title: 'A steady partner', description: 'Our clear process and hands-on coordination make a complex journey feel calm and supported.' },
];

function WhyChooseUs() {
  return (
    <section className="why-choose section" aria-labelledby="why-choose-title">
      <div className="container why-choose__grid">
        <motion.div
          className="why-choose__visual"
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <img src="https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1100&q=85" alt="Warm, carefully composed residential dining interior" loading="lazy" />
          <div className="why-choose__stat"><strong>10+</strong><span>Years creating<br />meaningful spaces</span></div>
        </motion.div>
        <div className="why-choose__content">
          <p className="eyebrow">The GAAMI difference</p>
          <h2 id="why-choose-title">Good design changes how a day feels.</h2>
          <p className="why-choose__lead">We believe a beautiful home should do more than impress. It should bring ease, delight and a quiet sense of belonging to the everyday.</p>
          <div className="why-choose__reasons">
            {reasons.map(({ title, description }, index) => (
              <motion.div className="reason" key={title} initial={{ opacity: 0, x: 18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45, delay: index * 0.1 }}>
                <span className="reason__icon"><HiCheck aria-hidden="true" /></span>
                <div><h3>{title}</h3><p>{description}</p></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
