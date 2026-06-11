import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMapPin, FiPhone, FiMail, FiCheck } from 'react-icons/fi';
import { MdBed, MdBathtub, MdGarage } from 'react-icons/md';
import { getPropertyById } from '../../services/api';
import { useRecentlyViewed } from '../../context/RecentlyViewedContext';
import { formatFullPrice, formatArea } from '../../utils/formatters';
import PropertyGallery from '../../components/PropertyGallery/PropertyGallery';
import PropertyGrid from '../../components/PropertyGrid/PropertyGrid';
import SafeImage, { FALLBACK_AGENT_IMAGE } from '../../components/SafeImage/SafeImage';
import { PageLoader } from '../../components/Loader/Loader';
import './PropertyDetails.css';

const PropertyDetails = () => {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addRecentlyViewed } = useRecentlyViewed();

  useEffect(() => {
    setLoading(true);
    setError(null);
    getPropertyById(id)
      .then((res) => {
        setProperty(res.data);
        addRecentlyViewed(res.data);
      })
      .catch((err) => {
        setError(err.message);
        setProperty(null);
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <PageLoader />;

  if (error || !property) {
    return (
      <div className="property-details__not-found container">
        <h2>{error || 'Property not found'}</h2>
        <Link to="/properties" className="btn btn-primary">Back to Properties</Link>
      </div>
    );
  }

  const stats = [
    { icon: MdBed, label: 'Bedrooms', value: property?.bedrooms },
    { icon: MdBathtub, label: 'Bathrooms', value: property?.bathrooms },
    { icon: FiMapPin, label: 'Area', value: formatArea(property?.area) },
    { icon: MdGarage, label: 'Garage', value: property?.garage ?? '—' },
    { icon: FiCheck, label: 'Year Built', value: property?.yearBuilt },
  ];

  return (
    <motion.div
      className="property-details"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container">
        <div className="property-details__grid">
          <div className="property-details__gallery">
            <PropertyGallery images={property?.images} title={property?.title} />
          </div>

          <div className="property-details__info glass-card">
            <span className={`badge badge--${property?.status === 'For Rent' ? 'rent' : 'sale'}`}>
              {property?.status}
            </span>
            <h1>{property?.title}</h1>
            <p className="property-details__price">
              {formatFullPrice(property?.price, property?.listingType)}
            </p>
            <p className="property-details__location">
              <FiMapPin /> {property?.location}
            </p>

            <div className="property-details__stats">
              {stats.map((stat, i) => (
                <div key={i} className="property-details__stat">
                  <stat.icon />
                  <div>
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="property-details__section">
              <h3>Description</h3>
              <p>{property?.description}</p>
            </div>

            {property?.amenities?.length > 0 && (
              <div className="property-details__section">
                <h3>Amenities</h3>
                <div className="property-details__tags">
                  {property.amenities.map((a) => (
                    <span key={a} className="property-details__tag">{a}</span>
                  ))}
                </div>
              </div>
            )}

            {property?.features?.length > 0 && (
              <div className="property-details__section">
                <h3>Features</h3>
                <ul className="property-details__features">
                  {property.features.map((f) => (
                    <li key={f}><FiCheck /> {f}</li>
                  ))}
                </ul>
              </div>
            )}

            {property?.agent && (
              <div className="property-details__agent">
                <SafeImage
                  src={property.agent?.image}
                  alt={property.agent?.name}
                  fallback={FALLBACK_AGENT_IMAGE}
                />
                <div>
                  <h4>{property.agent?.name}</h4>
                  <p>{property.agent?.title}</p>
                  <div className="property-details__agent-contact">
                    <span><FiPhone /> {property.agent?.phone}</span>
                    <span><FiMail /> {property.agent?.email}</span>
                  </div>
                </div>
                <Link to={`/agents/${property.agent?.id}`} className="btn btn-primary btn-ripple">
                  Contact Agent
                </Link>
              </div>
            )}
          </div>
        </div>

        {property?.similar?.length > 0 && (
          <div className="property-details__similar">
            <h2 className="section-title">Similar Properties</h2>
            <PropertyGrid properties={property.similar} />
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default PropertyDetails;
