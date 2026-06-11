import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiPhone, FiMail, FiLinkedin, FiTwitter, FiInstagram } from 'react-icons/fi';
import SafeImage, { FALLBACK_AGENT_IMAGE } from '../SafeImage/SafeImage';
import './AgentCard.css';

const AgentCard = ({ agent, index = 0 }) => (
  <motion.div
    className="agent-card glass-card"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1, duration: 0.5 }}
    whileHover={{ y: -8, boxShadow: 'var(--shadow-glow)' }}
  >
    <div className="agent-card__image">
      <SafeImage src={agent?.image} alt={agent?.name} fallback={FALLBACK_AGENT_IMAGE} />
    </div>
    <div className="agent-card__body">
      <h3 className="agent-card__name">{agent?.name}</h3>
      <p className="agent-card__title">{agent?.title}</p>
      <p className="agent-card__specialty">{agent?.specialty}</p>
      <div className="agent-card__contact">
        <span><FiPhone /> {agent?.phone}</span>
        <span><FiMail /> {agent?.email}</span>
      </div>
      <div className="agent-card__social">
        <a href={agent?.social?.linkedin || '#'} aria-label="LinkedIn"><FiLinkedin /></a>
        <a href={agent?.social?.twitter || '#'} aria-label="Twitter"><FiTwitter /></a>
        <a href={agent?.social?.instagram || '#'} aria-label="Instagram"><FiInstagram /></a>
      </div>
      <Link to={`/agents/${agent?.id}`} className="btn btn-primary btn-ripple agent-card__btn">
        View Profile
      </Link>
    </div>
  </motion.div>
);

export default AgentCard;
