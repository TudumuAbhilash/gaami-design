import PageHero from "../../components/PageHero/PageHero";
import ServiceGrid from "../../components/ServiceGrid/ServiceGrid";
import WhyChooseUs from "../../components/WhyChooseUs/WhyChooseUs";
import ContactCta from "../../components/ContactCta/ContactCta";

function Services() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title={
          <>
            Interior solutions
            <em> crafted for every lifestyle.</em>
          </>
        }
        description="From concept to completion, GAAMI DESIGN delivers premium interior design solutions that combine creativity, functionality and exceptional craftsmanship."
        image="https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1800&q=80"
        imageAlt="Interior Design"
      />

      <ServiceGrid />

      <WhyChooseUs />

      <ContactCta />
    </>
  );
}

export default Services;