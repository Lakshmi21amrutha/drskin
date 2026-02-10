// src/components/Navbar.jsx - BEGINNER VERSION
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, LogOut, User } from 'lucide-react';
import { isLoggedIn, getUser, logout } from '../utils/auth';
import toast from 'react-hot-toast';
import './Navbar.css';

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // Check if user is logged in when component loads
  useEffect(() => {
    if (isLoggedIn()) {
      setUser(getUser());
    }
  }, []); // Run once when component mounts

  // Handle logout
  const handleLogout = () => {
    logout();
    setUser(null);
    setIsMenuOpen(false);
    toast.success('Logged out successfully!');
    navigate('/');
  };

  // Close menu when clicking a link
  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-wrapper">
          
          {/* Logo */}
          <Link to="/" className="logo">
            <div className="logo-icon">
              {/* Placeholder for logo - you'll add image later */}
              <span className="logo-text-dr">Dr</span>
              <span className="logo-text-skin">Skin</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
            <Link to="/" onClick={closeMenu}>Home</Link>
            <Link to="/services" onClick={closeMenu}>Services</Link>
            <Link to="/about" onClick={closeMenu}>About</Link>
            <Link to="/contact" onClick={closeMenu}>Contact</Link>

            {/* Show different buttons based on login status */}
            {user ? (
              <>
                <Link to="/booking" className="btn btn-primary" onClick={closeMenu}>
                   Appointments
                </Link>
                <button onClick={handleLogout} className="btn btn-outline">
                  <LogOut size={18} />
                  Logout
                </button>
              </>
            ) : (
              <Link to="/auth" className="btn btn-primary" onClick={closeMenu}>
                <User size={18} />
                Login / Sign Up
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;