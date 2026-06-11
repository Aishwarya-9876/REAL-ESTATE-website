import { FiTarget, FiEye, FiHeart } from 'react-icons/fi';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import AnimatedCounter from '../../components/AnimatedCounter/AnimatedCounter';
import AgentCard from '../../components/AgentCard/AgentCard';
import { useEffect, useState } from 'react';
import { getAgents } from '../../services/api';
import './About.css';

const values = [
  {
    icon: FiTarget,
    title: 'Our Mission',
    desc: 'To redefine luxury real estate by connecting discerning clients with exceptional properties through innovation, integrity, and unparalleled service.',
  },
  {
    icon: FiEye,
    title: 'Our Vision',
    desc: 'To be the world\'s most trusted premium real estate platform, setting the standard for excellence in every transaction.',
  },
  {
    icon: FiHeart,
    title: 'Our Values',
    desc: 'Transparency, excellence, and client-first approach guide every decision we make. We believe in building lasting relationships.',
  },
];

const About = () => {
  const revealRef = useScrollReveal();
  const [agents, setAgents] = useState([]);

  useEffect(() => {
    getAgents().then((res) => setAgents(res.data.slice(0, 3))).catch(console.error);
  }, []);

  return (
    <div className="about-page" ref={revealRef}>
      <div className="container scroll-reveal">
        <section className="about-page__hero">
          <div className="about-page__hero-text">
            <h1 className="section-title">About Us</h1>
            <p>
              EstateHub was founded with a singular vision: to transform the luxury real estate experience.
              Since our inception, we have helped thousands of clients find their dream homes across the most
              prestigious markets in the world.
            </p>
            <p>
              Our platform combines cutting-edge technology with the personal touch of expert agents,
              delivering a seamless journey from search to closing. Every property on EstateHub is
              carefully curated to meet the highest standards of luxury living.
            </p>
          </div>
          <div className="about-page__hero-image">
            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop"
              alt="Modern architecture"
            />
          </div>
        </section>

        <section className="about-page__stats">
          {[
            { value: 15, suffix: '+', label: 'Years Experience' },
            { value: 1000, suffix: '+', label: 'Properties Listed' },
            { value: 500, suffix: '+', label: 'Happy Clients' },
            { value: 50, suffix: '+', label: 'Awards Won' },
          ].map((stat, i) => (
            <div key={i} className="about-page__stat glass-card">
              <span className="about-page__stat-value">
                <AnimatedCounter end={stat.value} />
                {stat.suffix}
              </span>
              <span className="about-page__stat-label">{stat.label}</span>
            </div>
          ))}
        </section>

        <section className="about-page__values">
          {values.map((item, i) => (
            <div key={i} className="about-page__value glass-card">
              <div className="about-page__value-icon">
                <item.icon />
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </section>

        <section className="about-page__team">
          <h2 className="section-title text-center">Our Leadership Team</h2>
          <p className="section-subtitle text-center mx-auto">
            The experts behind EstateHub&apos;s success.
          </p>
          <div className="about-page__team-grid">
            {agents.map((agent, i) => (
              <AgentCard key={agent.id} agent={agent} index={i} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
