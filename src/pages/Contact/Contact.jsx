import PageHero from "../../components/PageHero/PageHero";
import ContactSection from "../../components/ContactSection/ContactSection";

function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title={
          <>
            Let's bring your
            <em> dream space to life.</em>
          </>
        }
        description="Have a project in mind? We'd love to hear from you. Reach out for a consultation or simply ask us a question."
        image="https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1800&q=80"
        imageAlt="Contact GAAMI DESIGN"
      />

      <ContactSection />
    </>
  );
}

export default Contact;