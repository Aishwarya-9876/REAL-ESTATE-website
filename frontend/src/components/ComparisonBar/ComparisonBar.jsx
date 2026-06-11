import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiLayers } from 'react-icons/fi';
import SafeImage from '../SafeImage/SafeImage';
import { useComparison } from '../../context/ComparisonContext';
import './ComparisonBar.css';

const ComparisonBar = () => {
  const { compareList, removeFromCompare, clearCompare } = useComparison();

  if (!compareList.length) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="comparison-bar glass-card"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
      >
        <div className="comparison-bar__inner">
          <FiLayers className="comparison-bar__icon" />
          <span className="comparison-bar__count">
            {compareList.length} propert{compareList.length > 1 ? 'ies' : 'y'} selected
          </span>
          <div className="comparison-bar__items">
            {compareList.map((p) => (
              <div key={p.id} className="comparison-bar__item">
                <SafeImage src={p?.images?.[0]} alt={p?.title} />
                <button onClick={() => removeFromCompare(p.id)} aria-label="Remove">
                  <FiX />
                </button>
              </div>
            ))}
          </div>
          <Link to="/compare" className="btn btn-primary btn-ripple">Compare</Link>
          <button className="comparison-bar__clear" onClick={clearCompare}>Clear</button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ComparisonBar;
