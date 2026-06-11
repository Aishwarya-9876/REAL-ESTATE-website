import { useState } from 'react';
import { FiMail, FiSend } from 'react-icons/fi';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './Newsletter.css';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const revealRef = useScrollReveal();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <section className="newsletter section" ref={revealRef}>
      <div className="container scroll-reveal">
        <div className="newsletter__card glass-card">
          <div className="newsletter__content">
            <FiMail className="newsletter__icon" />
            <h2 className="newsletter__title">Stay Updated</h2>
            <p className="newsletter__desc">
              Subscribe to our newsletter for exclusive property listings, market insights, and luxury living tips.
            </p>
            <form className="newsletter__form" onSubmit={handleSubmit}>
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-primary btn-ripple">
                <FiSend /> Subscribe
              </button>
            </form>
            {submitted && (
              <p className="newsletter__success">Thank you for subscribing!</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
