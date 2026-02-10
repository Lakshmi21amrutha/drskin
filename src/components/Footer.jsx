// src/components/Footer.jsx - BEGINNER VERSION
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          
          {/* Brand Section */}
          <div className="footer-section">
            <div className="footer-logo">
              <span className="logo-text-dr">Dr</span>
              <span className="logo-text-skin">Skin</span>
            </div>
            <p className="footer-tagline">
              Your trusted partner for healthy, radiant skin.
            </p>
            <div className="social-links">
              <a href="#" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" aria-label="Twitter">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/skin-quiz">Skin Quiz</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="footer-section">
            <h4>Our Services</h4>
            <ul className="footer-links">
              <li><a href="#acne">Acne Treatment</a></li>
              <li><a href="#antiaging">Anti-Aging Therapy</a></li>
              <li><a href="#laser">Laser Treatment</a></li>
              <li><a href="#peels">Chemical Peels</a></li>
              <li><a href="#consultation">Consultation</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-section">
            <h4>Contact Us</h4>
            <ul className="footer-contacts">
              <li>
                <MapPin size={18} />
                <span>123 Medical Plaza, NY 10001</span>
              </li>
              <li>
                <Phone size={18} />
                <span>9988127633</span>
              </li>
              <li>
                <Mail size={18} />
                <span>info@drskin.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p>&copy; 2026 Dr. Skin. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#privacy">Privacy Policy</a>
            <span>•</span>
            <a href="#terms">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;