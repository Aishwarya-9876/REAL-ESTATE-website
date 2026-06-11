import { useState } from 'react';
import { FiPhone, FiMail, FiMapPin, FiClock, FiChevronDown } from 'react-icons/fi';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './Contact.css';

const faqs = [
  {
    q: 'How do I schedule a property viewing?',
    a: 'You can schedule a viewing by contacting the listing agent directly through the property details page, or by filling out our contact form.',
  },
  {
    q: 'What areas do you cover?',
    a: 'EstateHub covers premium markets across the United States including Beverly Hills, Malibu, New York, Miami, Palm Beach, and more.',
  },
  {
    q: 'Do you offer property management services?',
    a: 'Yes, we offer comprehensive property management services for luxury properties including maintenance, tenant screening, and financial reporting.',
  },
  {
    q: 'How are property listings verified?',
    a: 'Every listing on EstateHub goes through a rigorous verification process including documentation review, property inspection, and agent credential verification.',
  },
];

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const revealRef = useScrollReveal();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="contact-page" ref={revealRef}>
      <div className="container scroll-reveal">
        <div className="contact-page__header">
          <h1 className="section-title">Contact Us</h1>
          <p className="section-subtitle">
            Get in touch with our team. We&apos;re here to help you find your dream property.
          </p>
        </div>

        <div className="contact-page__grid">
          <div className="contact-page__info">
            {[
              { icon: FiPhone, title: 'Phone', value: '+1 (555) 123-4567' },
              { icon: FiMail, title: 'Email', value: 'info@estatehub.com' },
              { icon: FiMapPin, title: 'Address', value: '123 Luxury Ave, Beverly Hills, CA 90210' },
              { icon: FiClock, title: 'Hours', value: 'Mon - Fri: 9AM - 6PM' },
            ].map((item, i) => (
              <div key={i} className="contact-page__info-card glass-card">
                <item.icon className="contact-page__info-icon" />
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.value}</p>
                </div>
              </div>
            ))}

            <div className="contact-page__map glass-card">
              <iframe
                title="EstateHub Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.0!2d-118.4!3d34.07!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDA0JzEyLjAiTiAxMTjCsDI0JzAwLjAiVw!5e0!3m2!1sen!2sus!4v1"
                width="100%"
                height="250"
                style={{ border: 0, borderRadius: '12px' }}
                allowFullScreen=""
                loading="lazy"
              />
            </div>
          </div>

          <form className="contact-page__form glass-card" onSubmit={handleSubmit}>
            <h3>Send us a Message</h3>
            <div className="contact-page__field">
              <label htmlFor="name">Your Name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="John Doe"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="contact-page__field">
              <label htmlFor="email">Your Email</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="john@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="contact-page__field">
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="Property Inquiry"
                value={form.subject}
                onChange={handleChange}
                required
              />
            </div>
            <div className="contact-page__field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Tell us how we can help..."
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary btn-ripple contact-page__submit">
              Send Message
            </button>
            {submitted && <p className="contact-page__success">Message sent successfully!</p>}
          </form>
        </div>

        <section className="contact-page__faq">
          <h2 className="section-title text-center">Frequently Asked Questions</h2>
          <div className="contact-page__faq-list">
            {faqs.map((faq, i) => (
              <div key={i} className={`contact-page__faq-item glass-card ${openFaq === i ? 'open' : ''}`}>
                <button className="contact-page__faq-question" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  {faq.q}
                  <FiChevronDown />
                </button>
                <div className="contact-page__faq-answer">
                  <p>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Contact;
