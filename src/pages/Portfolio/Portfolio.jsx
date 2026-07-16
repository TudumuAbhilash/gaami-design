import PageHero from "../../components/PageHero/PageHero";
import PortfolioGallery from "../../components/PortfolioGallery/PortfolioGallery";
import ContactCta from "../../components/ContactCta/ContactCta";

function Portfolio() {
  return (
    <>
      <PageHero
        eyebrow="Our Portfolio"
        title={
          <>
            Spaces that inspire
            <em> every day.</em>
          </>
        }
        description="Explore some of our carefully designed residential and commercial interiors."
        image="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1800&q=80"
        imageAlt="Luxury Interior"
      />

      <PortfolioGallery />

      <ContactCta />
    </>
  );
}

export default Portfolio;