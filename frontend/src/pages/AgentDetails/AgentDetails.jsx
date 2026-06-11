import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiPhone, FiMail, FiLinkedin, FiTwitter, FiInstagram, FiAward, FiStar } from 'react-icons/fi';
import { getAgentById } from '../../services/api';
import PropertyGrid from '../../components/PropertyGrid/PropertyGrid';
import SafeImage, { FALLBACK_AGENT_IMAGE } from '../../components/SafeImage/SafeImage';
import { PageLoader } from '../../components/Loader/Loader';
import './AgentDetails.css';

const AgentDetails = () => {
  const { id } = useParams();
  const [agent, setAgent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    getAgentById(id)
      .then((res) => setAgent(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <PageLoader />;

  if (error || !agent) {
    return (
      <div className="agent-details__not-found container">
        <h2>{error || 'Agent not found'}</h2>
        <Link to="/agents" className="btn btn-primary">Back to Agents</Link>
      </div>
    );
  }

  return (
    <motion.div
      className="agent-details"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container">
        <div className="agent-details__profile glass-card">
          <div className="agent-details__image">
            <SafeImage
              src={agent?.image}
              alt={agent?.name}
              fallback={FALLBACK_AGENT_IMAGE}
            />
          </div>
          <div className="agent-details__info">
            <h1>{agent?.name}</h1>
            <p className="agent-details__title">{agent?.title}</p>
            <p className="agent-details__specialty">{agent?.specialty}</p>
            <p className="agent-details__bio">{agent?.bio}</p>

            <div className="agent-details__stats">
              <div>
                <FiAward />
                <strong>{agent?.experience}+</strong>
                <span>Years Experience</span>
              </div>
              <div>
                <FiStar />
                <strong>{agent?.rating}</strong>
                <span>Rating</span>
              </div>
              <div>
                <strong>{agent?.propertiesSold}</strong>
                <span>Properties Sold</span>
              </div>
            </div>

            <div className="agent-details__contact">
              <span><FiPhone /> {agent?.phone}</span>
              <span><FiMail /> {agent?.email}</span>
            </div>

            <div className="agent-details__social">
              <a href={agent?.social?.linkedin || '#'} aria-label="LinkedIn"><FiLinkedin /></a>
              <a href={agent?.social?.twitter || '#'} aria-label="Twitter"><FiTwitter /></a>
              <a href={agent?.social?.instagram || '#'} aria-label="Instagram"><FiInstagram /></a>
            </div>

            <Link to="/contact" className="btn btn-primary btn-ripple">
              Contact Agent
            </Link>
          </div>
        </div>

        {agent?.properties?.length > 0 && (
          <div className="agent-details__listings">
            <h2 className="section-title">Listed Properties</h2>
            <PropertyGrid properties={agent.properties} />
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default AgentDetails;
