import PageHero from "../../components/PageHero/PageHero";
import AboutStory from "../../components/AboutStory/AboutStory";
import WhyChooseUs from "../../components/WhyChooseUs/WhyChooseUs";
import Process from "../../components/Process/Process";
import ContactCta from "../../components/ContactCta/ContactCta";

function About() {
  return (
    <>
      <PageHero
        eyebrow="About GAAMI DESIGN"
        title={
          <>
            Designing spaces that
            <em> inspire everyday living.</em>
          </>
        }
        description="GAAMI DESIGN is a modern interior design studio dedicated to creating timeless spaces that blend aesthetics, functionality, and comfort. Every project is thoughtfully crafted to reflect the lifestyle and personality of our clients."
        image="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=85"
        imageAlt="Luxury Interior"
      />

      <AboutStory />

      <WhyChooseUs />

      <Process />

      <ContactCta />
    </>
  );
}

export default About;