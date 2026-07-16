import { motion } from "framer-motion";
import "./AboutStory.css";

function AboutStory() {
  return (
    <section className="about-story section">
      <div className="container about-story__grid">

        <motion.div
          className="about-story__content"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="eyebrow">Who We Are</p>

          <h2>
            Creating interiors that feel
            <span> elegant, personal and timeless.</span>
          </h2>

          <p>
            At GAAMI DESIGN, we believe every space should tell a story.
            We create interiors that balance beauty, comfort and
            functionality while reflecting the unique personality of
            every client.
          </p>

          <p>
            From luxurious residences to modern commercial spaces,
            our team manages every stage—from concept to completion—
            ensuring exceptional quality and attention to detail.
          </p>

          <div className="about-story__stats">

            <div>
              <h3>250+</h3>
              <p>Projects Completed</p>
            </div>

            <div>
              <h3>10+</h3>
              <p>Years Experience</p>
            </div>

            <div>
              <h3>98%</h3>
              <p>Client Satisfaction</p>
            </div>

          </div>

        </motion.div>

        <motion.div
          className="about-story__image"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <img
            src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80"
            alt="GAAMI Design Interior"
          />
        </motion.div>

      </div>
    </section>
  );
}

export default AboutStory;