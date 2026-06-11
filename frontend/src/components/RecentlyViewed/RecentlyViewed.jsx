import { Link } from 'react-router-dom';
import { useRecentlyViewed } from '../../context/RecentlyViewedContext';
import { formatPrice } from '../../utils/formatters';
import SafeImage from '../SafeImage/SafeImage';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './RecentlyViewed.css';

const RecentlyViewed = () => {
  const { recentlyViewed } = useRecentlyViewed();
  const revealRef = useScrollReveal();

  if (!recentlyViewed.length) return null;

  return (
    <section className="recently-viewed section" ref={revealRef}>
      <div className="container scroll-reveal">
        <h2 className="section-title">Recently Viewed</h2>
        <div className="recently-viewed__grid">
          {recentlyViewed.map((property) => (
            <Link
              key={property.id}
              to={`/properties/${property.id}`}
              className="recently-viewed__card glass-card"
            >
              <SafeImage src={property?.images?.[0]} alt={property?.title} />
              <div className="recently-viewed__info">
                <h4>{property?.title}</h4>
                <span>{formatPrice(property?.price, property?.listingType)}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentlyViewed;
