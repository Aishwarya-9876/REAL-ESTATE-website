import { FiShield, FiTrendingUp, FiGlobe, FiAward } from 'react-icons/fi';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './WhyChooseUs.css';

const features = [
  {
    icon: FiShield,
    title: 'Trusted & Secure',
    desc: 'Every listing is verified and backed by our comprehensive security protocols.',
  },
  {
    icon: FiTrendingUp,
    title: 'Market Insights',
    desc: 'Access real-time market data and expert analysis to make informed decisions.',
  },
  {
    icon: FiGlobe,
    title: 'Global Network',
    desc: 'Connect with premium properties and agents across major luxury markets worldwide.',
  },
  {
    icon: FiAward,
    title: 'Award Winning',
    desc: 'Recognized as the leading luxury real estate platform for five consecutive years.',
  },
];

const WhyChooseUs = () => {
  const revealRef = useScrollReveal();

  return (
    <section className="why-choose section" ref={revealRef}>
      <div className="container scroll-reveal">
        <h2 className="section-title text-center">Why Choose Us</h2>
        <p className="section-subtitle text-center mx-auto">
          Experience the difference of working with a premium real estate platform.
        </p>
        <div className="why-choose__grid">
          {features.map((feature, i) => (
            <div key={i} className="why-choose__card glass-card">
              <div className="why-choose__icon">
                <feature.icon />
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
