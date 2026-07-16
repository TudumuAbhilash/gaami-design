import { HiArrowLeft, HiArrowRight, HiStar } from 'react-icons/hi';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import './Testimonials.css';

const testimonials = [
  { quote: 'GAAMI understood what we wanted before we could find the words for it. The final home feels quietly beautiful and completely ours.', name: 'Ananya & Rohan Mehta', project: 'Residence · Bengaluru' },
  { quote: 'Their attention to detail was extraordinary, but the process itself was surprisingly easy. We always knew what was happening and why.', name: 'Nisha Kapoor', project: 'Apartment · Mumbai' },
  { quote: 'They brought warmth and clarity to every decision. Our space now works beautifully for our family and feels effortless to live in.', name: 'Arjun Malhotra', project: 'Villa · Pune' },
];

function Testimonials() {
  return (
    <section className="testimonials section" aria-labelledby="testimonials-title">
      <div className="container testimonials__layout">
        <div className="testimonials__intro">
          <p className="eyebrow">Client notes</p>
          <h2 id="testimonials-title">The feeling is mutual.</h2>
          <div className="testimonials__controls">
            <button className="testimonial-prev" type="button" aria-label="Previous testimonial"><HiArrowLeft aria-hidden="true" /></button>
            <button className="testimonial-next" type="button" aria-label="Next testimonial"><HiArrowRight aria-hidden="true" /></button>
          </div>
        </div>
        <Swiper
          className="testimonials__slider"
          modules={[Navigation, A11y]}
          navigation={{ prevEl: '.testimonial-prev', nextEl: '.testimonial-next' }}
          a11y={{ prevSlideMessage: 'Previous testimonial', nextSlideMessage: 'Next testimonial' }}
          spaceBetween={24}
          slidesPerView={1}
          loop
        >
          {testimonials.map(({ quote, name, project }) => (
            <SwiperSlide key={name}>
              <blockquote className="testimonial-card">
                <div className="testimonial-card__stars" aria-label="Five out of five stars">{Array.from({ length: 5 }, (_, index) => <HiStar key={index} aria-hidden="true" />)}</div>
                <p>“{quote}”</p>
                <footer><strong>{name}</strong><span>{project}</span></footer>
              </blockquote>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

export default Testimonials;
