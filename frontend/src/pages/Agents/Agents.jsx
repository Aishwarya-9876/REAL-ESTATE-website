import { useEffect, useState } from 'react';
import { getAgents } from '../../services/api';
import AgentCard from '../../components/AgentCard/AgentCard';
import { PageLoader } from '../../components/Loader/Loader';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './Agents.css';

const Agents = () => {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const revealRef = useScrollReveal();

  const fetchAgents = () => {
    setLoading(true);
    setError(null);
    getAgents()
      .then((res) => setAgents(res.data || []))
      .catch((err) => {
        setError(err.message);
        setAgents([]);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchAgents();
  }, []);

  return (
    <div className="agents-page" ref={revealRef}>
      <div className="container scroll-reveal">
        <div className="agents-page__header">
          <h1 className="section-title">Our Agents</h1>
          <p className="section-subtitle">
            Meet our team of experienced luxury real estate professionals dedicated to finding your perfect property.
          </p>
        </div>

        {error && (
          <div className="agents-page__error glass-card">
            <p>{error}</p>
            <button className="btn btn-primary btn-ripple" onClick={fetchAgents}>Retry</button>
          </div>
        )}

        {loading ? (
          <PageLoader />
        ) : (
          <div className="agents-page__grid">
            {agents.map((agent, i) => (
              <AgentCard key={agent.id} agent={agent} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Agents;
