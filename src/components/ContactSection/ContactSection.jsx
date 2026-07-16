import "./ContactSection.css";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

function ContactSection() {
  return (
    <section className="contact-section section">
      <div className="container">

        <div className="contact-grid">

          {/* Left Side */}
          <div className="contact-info">

            <h2>Get in Touch</h2>

            <p>
              Whether you're planning a new home, renovating an existing space,
              or designing a commercial project, our team is here to help.
            </p>

            <div className="contact-card">
              <FaPhoneAlt />
              <div>
                <h4>Phone</h4>
                <p>+91 98765 43210</p>
              </div>
            </div>

            <div className="contact-card">
              <FaEnvelope />
              <div>
                <h4>Email</h4>
                <p>info@gaamidesign.com</p>
              </div>
            </div>

            <div className="contact-card">
              <FaMapMarkerAlt />
              <div>
                <h4>Office</h4>
                <p>Hyderabad, Telangana, India</p>
              </div>
            </div>

          </div>

          {/* Right Side */}

          <form className="contact-form">

            <input type="text" placeholder="Your Name" required />

            <input type="email" placeholder="Email Address" required />

            <input type="text" placeholder="Phone Number" />

            <textarea
              rows="6"
              placeholder="Tell us about your project..."
            ></textarea>

            <button type="submit">
              Send Message
            </button>

          </form>

        </div>

        <div className="map-container">

          <iframe
            title="Location"
            src="https://www.google.com/maps?q=Hyderabad&output=embed"
            loading="lazy"
          ></iframe>

        </div>

      </div>
    </section>
  );
}

export default ContactSection;