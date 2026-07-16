import { motion } from 'framer-motion';
import './Process.css';

const steps = [
  { number: '01', title: 'Listen', description: 'We start with your routines, aspirations and the feeling you want to come home to.' },
  { number: '02', title: 'Shape', description: 'We translate the brief into a clear design direction, spatial plan and material story.' },
  { number: '03', title: 'Refine', description: 'Every selection is resolved with care, from custom details to lighting and styling.' },
  { number: '04', title: 'Realise', description: 'We coordinate the execution and finishing layers for a seamless, considered outcome.' },
];

function Process() {
  return (
    <section className="process section" aria-labelledby="process-title">
      <div className="container">
        <div className="process__intro">
          <p className="eyebrow">Our process</p>
          <h2 id="process-title">A clear path to a deeply personal space.</h2>
          <p>We pair a calm, collaborative process with detailed execution, so every step feels as considered as the final result.</p>
        </div>

        <div className="process__steps">
          {steps.map(({ number, title, description }, index) => (
            <motion.article
              className="process-step"
              key={number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
            >
              <span className="process-step__number">{number}</span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Process;
