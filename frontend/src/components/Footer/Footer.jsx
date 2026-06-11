import { Link } from 'react-router-dom';
import { FiHome, FiMail, FiPhone, FiMapPin, FiFacebook, FiTwitter, FiInstagram, FiLinkedin } from 'react-icons/fi';
import './Footer.css';

const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer__grid">
        <div className="footer__brand">
          <Link to="/" className="footer__logo">
            <FiHome />
            <span>EstateHub</span>
          </Link>
          <p className="footer__desc">
            Your premier destination for luxury real estate. Discover exceptional properties and connect with top agents worldwide.
          </p>
          <div className="footer__social">
            <a href="#" aria-label="Facebook"><FiFacebook /></a>
            <a href="#" aria-label="Twitter"><FiTwitter /></a>
            <a href="#" aria-label="Instagram"><FiInstagram /></a>
            <a href="#" aria-label="LinkedIn"><FiLinkedin /></a>
          </div>
        </div>

        <div className="footer__links">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/properties">Properties</Link></li>
            <li><Link to="/agents">Agents</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer__links">
          <h4>Property Types</h4>
          <ul>
            <li><Link to="/properties?type=Villa">Villas</Link></li>
            <li><Link to="/properties?type=Penthouse">Penthouses</Link></li>
            <li><Link to="/properties?type=Estate">Estates</Link></li>
            <li><Link to="/properties?type=Condo">Condos</Link></li>
            <li><Link to="/properties?type=Loft">Lofts</Link></li>
          </ul>
        </div>

        <div className="footer__contact">
          <h4>Contact Info</h4>
          <ul>
            <li><FiMapPin /> 123 Luxury Ave, Beverly Hills, CA</li>
            <li><FiPhone /> +1 (555) 123-4567</li>
            <li><FiMail /> info@estatehub.com</li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <p>&copy; {new Date().getFullYear()} EstateHub. All rights reserved.</p>
        <div className="footer__bottom-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
