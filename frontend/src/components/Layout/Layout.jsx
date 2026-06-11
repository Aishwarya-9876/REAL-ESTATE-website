import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
import PremiumBackground from '../PremiumBackground/PremiumBackground';
import ScrollProgress from '../ScrollProgress/ScrollProgress';
import BackToTop from '../BackToTop/BackToTop';
import CustomCursor from '../CustomCursor/CustomCursor';
import ComparisonBar from '../ComparisonBar/ComparisonBar';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

const Layout = () => {
  const location = useLocation();

  return (
    <div className="page-wrapper">
      <PremiumBackground />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.3 }}
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>
      <Footer />
      <BackToTop />
      <ComparisonBar />
    </div>
  );
};

export default Layout;
