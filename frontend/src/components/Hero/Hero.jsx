import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SearchBar from '../SearchBar/SearchBar';
import StatsCounter from '../StatsCounter/StatsCounter';
import './Hero.css';

const Hero = () => (
  <section className="hero">
    <div className="hero__bg">
      <img
        src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&h=1080&fit=crop"
        alt="Luxury villa"
      />
      <div className="hero__overlay" />
    </div>

    <div className="container hero__content">
      <motion.div
        className="hero__text"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="hero__title">
          Find Your <span className="gradient-text">Dream</span> Home
        </h1>
        <p className="hero__subtitle">The perfect place to live your best life.</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <SearchBar variant="hero" />
      </motion.div>

      <motion.div
        className="hero__cta"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <Link to="/properties" className="btn btn-primary btn-ripple">
          Browse Properties
        </Link>
        <Link to="/agents" className="btn btn-outline btn-ripple">
          Meet Our Agents
        </Link>
      </motion.div>

      <StatsCounter />

      <motion.div
        className="hero__floating-card glass-card"
        initial={{ opacity: 0, x: 60, rotate: 5 }}
        animate={{ opacity: 1, x: 0, rotate: 0 }}
        transition={{ duration: 1, delay: 0.6 }}
      >
        <img
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=300&fit=crop"
          alt="Featured property"
        />
        <div className="hero__floating-card-info">
          <span className="hero__floating-card-price">$8.5M</span>
          <span className="hero__floating-card-title">Modern Luxury Villa</span>
        </div>
      </motion.div>
    </div>
  </section>
);

export default Hero;
