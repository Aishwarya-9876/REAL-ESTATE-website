import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getFeaturedProperties } from '../../services/api';
import PropertyGrid from '../PropertyGrid/PropertyGrid';
import { PropertyGridSkeleton } from '../Loader/Loader';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './FeaturedProperties.css';

const FeaturedProperties = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const revealRef = useScrollReveal();

  useEffect(() => {
    getFeaturedProperties()
      .then((res) => setProperties(res.data || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="featured section" ref={revealRef}>
      <div className="container scroll-reveal">
        <div className="featured__header">
          <div>
            <h2 className="section-title">Featured Properties</h2>
            <p className="section-subtitle">Handpicked luxury properties for discerning buyers.</p>
          </div>
          <Link to="/properties" className="btn btn-outline">View All</Link>
        </div>
        {loading ? (
          <PropertyGridSkeleton count={3} />
        ) : error ? (
          <p className="featured__error">{error}</p>
        ) : (
          <PropertyGrid properties={properties} />
        )}
      </div>
    </section>
  );
};

export default FeaturedProperties;
