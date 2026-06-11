import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHome } from 'react-icons/fi';
import './NotFound.css';

const NotFound = () => (
  <div className="not-found">
    <motion.div
      className="not-found__content glass-card"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <span className="not-found__code">404</span>
      <h1>Page Not Found</h1>
      <p>The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
      <Link to="/" className="btn btn-primary btn-ripple">
        <FiHome /> Back to Home
      </Link>
    </motion.div>
  </div>
);

export default NotFound;
