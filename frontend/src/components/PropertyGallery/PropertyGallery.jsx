import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SafeImage, { FALLBACK_PROPERTY_IMAGE } from '../SafeImage/SafeImage';
import './PropertyGallery.css';

const PropertyGallery = ({ images = [], title }) => {
  const galleryImages = images?.length ? images : [FALLBACK_PROPERTY_IMAGE];
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  return (
    <div className="property-gallery">
      <div className="property-gallery__main" onClick={() => setLightbox(true)}>
        <motion.div
          key={activeIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <SafeImage
            src={galleryImages[activeIndex]}
            alt={`${title} - ${activeIndex + 1}`}
          />
        </motion.div>
      </div>
      <div className="property-gallery__thumbs">
        {galleryImages.map((img, i) => (
          <button
            key={i}
            className={`property-gallery__thumb ${i === activeIndex ? 'active' : ''}`}
            onClick={() => setActiveIndex(i)}
          >
            <SafeImage src={img} alt={`${title} thumbnail ${i + 1}`} />
          </button>
        ))}
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="property-gallery__lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(false)}
          >
            <SafeImage src={galleryImages[activeIndex]} alt={title || 'Property'} />
            <button className="property-gallery__close" onClick={() => setLightbox(false)}>
              &times;
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PropertyGallery;
