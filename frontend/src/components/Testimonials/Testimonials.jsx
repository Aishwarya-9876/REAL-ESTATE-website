import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiStar } from 'react-icons/fi';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './Testimonials.css';

const testimonials = [
  {
    name: 'Robert & Lisa Chen',
    role: 'Home Buyers',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    text: 'EstateHub made finding our dream home effortless. The team was professional, responsive, and truly understood what we were looking for.',
    rating: 5,
  },
  {
    name: 'Amanda Foster',
    role: 'Property Investor',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
    text: 'Outstanding service from start to finish. Their market insights helped me make informed investment decisions. Highly recommended!',
    rating: 5,
  },
  {
    name: 'James Morrison',
    role: 'Luxury Home Seller',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
    text: 'Sold my Beverly Hills estate above asking price in just two weeks. The marketing and presentation were world-class.',
    rating: 5,
  },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const revealRef = useScrollReveal();

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="testimonials section" ref={revealRef}>
      <div className="container scroll-reveal">
        <h2 className="section-title text-center">What Our Clients Say</h2>
        <p className="section-subtitle text-center mx-auto">
          Trusted by hundreds of clients worldwide for premium real estate services.
        </p>

        <div className="testimonials__slider">
          <button className="testimonials__nav" onClick={prev} aria-label="Previous">
            <FiChevronLeft />
          </button>

          <div className="testimonials__content">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                className="testimonials__card glass-card"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
              >
                <div className="testimonials__stars">
                  {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                    <FiStar key={i} />
                  ))}
                </div>
                <p className="testimonials__text">&ldquo;{testimonials[current].text}&rdquo;</p>
                <div className="testimonials__author">
                  <img src={testimonials[current].image} alt={testimonials[current].name} />
                  <div>
                    <strong>{testimonials[current].name}</strong>
                    <span>{testimonials[current].role}</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <button className="testimonials__nav" onClick={next} aria-label="Next">
            <FiChevronRight />
          </button>
        </div>

        <div className="testimonials__dots">
          {testimonials.map((_, i) => (
            <button
              key={i}
              className={`testimonials__dot ${i === current ? 'active' : ''}`}
              onClick={() => setCurrent(i)}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
