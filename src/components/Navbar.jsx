import { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-logo">
          <div className="logo-icon">🏦</div>
          <span className="logo-text">QuickLoan Pro</span>
        </div>

        {/* Desktop Menu */}
        <div className="navbar-menu">
          <a href="#dashboard" className="nav-link">Dashboard</a>
          <a href="#loans" className="nav-link">Loans</a>
          <a href="#applications" className="nav-link">Applications</a>
          <a href="#support" className="nav-link">Support</a>
        </div>

        {/* Right Section */}
        <div className="navbar-right">
          {/* Notifications */}
          <div className="notification-bell">
            <span className="bell-icon">🔔</span>
            <span className="notification-badge">3</span>
          </div>

          {/* User Profile */}
          <div className="user-profile">
            <div className="user-avatar">👤</div>
            <span className="user-name">John Doe</span>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className={`mobile-menu-btn ${isMobileMenuOpen ? 'active' : ''}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`mobile-menu ${isMobileMenuOpen ? 'active' : ''}`}>
          <a href="#dashboard" className="mobile-nav-link">Dashboard</a>
          <a href="#loans" className="mobile-nav-link">Loans</a>
          <a href="#applications" className="mobile-nav-link">Applications</a>
          <a href="#support" className="mobile-nav-link">Support</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;