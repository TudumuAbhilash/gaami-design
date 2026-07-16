import Hero from '../../components/Hero/Hero';
import AboutPreview from '../../components/AboutPreview/AboutPreview';
import ServicesPreview from '../../components/ServicesPreview/ServicesPreview';
import Process from '../../components/Process/Process';
import FeaturedProjects from '../../components/FeaturedProjects/FeaturedProjects';
import WhyChooseUs from '../../components/WhyChooseUs/WhyChooseUs';
import Testimonials from '../../components/Testimonials/Testimonials';
import ContactCta from '../../components/ContactCta/ContactCta';

function Home() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <ServicesPreview />
      <Process />
      <FeaturedProjects />
      <WhyChooseUs />
      <Testimonials />
      <ContactCta />
    </>
  );
}

export default Home;
