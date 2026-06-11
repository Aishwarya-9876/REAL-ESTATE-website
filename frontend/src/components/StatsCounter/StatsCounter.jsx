import { motion } from 'framer-motion';
import { FiHome, FiUsers, FiAward, FiHeadphones } from 'react-icons/fi';
import AnimatedCounter from '../AnimatedCounter/AnimatedCounter';
import './StatsCounter.css';

const stats = [
  { icon: FiHome, value: 1000, suffix: '+', label: 'Properties' },
  { icon: FiUsers, value: 500, suffix: '+', label: 'Happy Clients' },
  { icon: FiAward, value: 200, suffix: '+', label: 'Top Agents' },
  { icon: FiHeadphones, value: 24, suffix: '/7', label: 'Support' },
];

const StatsCounter = () => (
  <motion.div
    className="stats-counter"
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay: 0.5 }}
  >
    {stats.map((stat, i) => (
      <div key={i} className="stats-counter__card glass-card">
        <stat.icon className="stats-counter__icon" />
        <span className="stats-counter__value">
          <AnimatedCounter end={stat.value} />
          {stat.suffix}
        </span>
        <span className="stats-counter__label">{stat.label}</span>
      </div>
    ))}
  </motion.div>
);

export default StatsCounter;
