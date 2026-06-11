import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAgents } from '../../services/api';
import AgentCard from '../AgentCard/AgentCard';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './TopAgents.css';

const TopAgents = () => {
  const [agents, setAgents] = useState([]);
  const revealRef = useScrollReveal();

  useEffect(() => {
    getAgents()
      .then((res) => setAgents(res.data.slice(0, 3)))
      .catch(console.error);
  }, []);

  return (
    <section className="top-agents section" ref={revealRef}>
      <div className="container scroll-reveal">
        <div className="top-agents__header">
          <div>
            <h2 className="section-title">Top Agents</h2>
            <p className="section-subtitle">Work with the best in luxury real estate.</p>
          </div>
          <Link to="/agents" className="btn btn-outline">View All Agents</Link>
        </div>
        <div className="top-agents__grid">
          {agents.map((agent, i) => (
            <AgentCard key={agent.id} agent={agent} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopAgents;
