import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHeart, FiMapPin, FiMaximize2, FiLayers } from 'react-icons/fi';
import { MdBed, MdBathtub } from 'react-icons/md';
import { useFavorites } from '../../context/FavoritesContext';
import { useComparison } from '../../context/ComparisonContext';
import { formatPrice } from '../../utils/formatters';
import SafeImage from '../SafeImage/SafeImage';
import './PropertyCard.css';

const PropertyCard = ({ property, index = 0 }) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { isInCompare, addToCompare } = useComparison();

  const handleTilt = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
  };

  const resetTilt = (e) => {
    e.currentTarget.style.transform = '';
  };

  return (
    <motion.div
      className="property-card"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      onMouseMove={handleTilt}
      onMouseLeave={resetTilt}
    >
      <Link to={`/properties/${property?.id}`} className="property-card__link">
        <div className="property-card__image-wrap">
          <SafeImage src={property?.images?.[0]} alt={property?.title} />
          <div className="property-card__overlay" />
          <div className="property-card__badges">
            <span className={`badge badge--${property?.status === 'For Rent' ? 'rent' : 'sale'}`}>
              {property?.status}
            </span>
            {property?.isNew && <span className="badge badge--new">New</span>}
          </div>
          <div className="property-card__actions">
            <button
              className={`property-card__action ${isFavorite(property?.id) ? 'active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                toggleFavorite(property?.id);
              }}
              aria-label="Add to favorites"
            >
              <FiHeart />
            </button>
            <button
              className={`property-card__action ${isInCompare(property?.id) ? 'active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                addToCompare(property);
              }}
              aria-label="Add to compare"
            >
              <FiLayers />
            </button>
          </div>
        </div>

        <div className="property-card__body">
          <h3 className="property-card__title">{property?.title}</h3>
          <p className="property-card__price">{formatPrice(property?.price, property?.listingType)}</p>
          <p className="property-card__location">
            <FiMapPin /> {property?.location}
          </p>
          <div className="property-card__details">
            <span><MdBed /> {property?.bedrooms} Beds</span>
            <span><MdBathtub /> {property?.bathrooms} Baths</span>
            <span><FiMaximize2 /> {property?.area?.toLocaleString()} sq ft</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default PropertyCard;
