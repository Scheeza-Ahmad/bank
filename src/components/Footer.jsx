import { useState } from 'react'
import './Footer.css'

const Footer = () => {
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (email) {
      setIsSubscribed(true)
      setEmail('')
      setTimeout(() => setIsSubscribed(false), 3000)
    }
  }

  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Main Footer Content */}
        <div className="footer-main">
          
          {/* Company Info */}
          <div className="footer-section company-info">
            <div className="footer-logo">
              <div className="logo-icon">🏦</div>
              <span className="logo-text">QuickLoan Pro</span>
            </div>
            <p className="company-description">
              Your trusted digital banking partner offering instant loans, 
              seamless transactions, and financial growth opportunities. 
              Empowering your dreams with transparent and secure banking solutions.
            </p>
            <div className="social-links">
              <a href="#" className="social-link" aria-label="Facebook">
                <span className="social-icon">📘</span>
              </a>
              <a href="#" className="social-link" aria-label="Twitter">
                <span className="social-icon">🐦</span>
              </a>
              <a href="#" className="social-link" aria-label="LinkedIn">
                <span className="social-icon">💼</span>
              </a>
              <a href="#" className="social-link" aria-label="Instagram">
                <span className="social-icon">📷</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h3 className="footer-heading">Quick Links</h3>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#loans">Loan Products</a></li>
              <li><a href="#calculator">EMI Calculator</a></li>
              <li><a href="#contact">Contact Us</a></li>
            </ul>
          </div>

          {/* Loan Products */}
          <div className="footer-section">
            <h3 className="footer-heading">Loan Products</h3>
            <ul className="footer-links">
              <li><a href="#personal-loan">Personal Loan</a></li>
              <li><a href="#home-loan">Home Loan</a></li>
              <li><a href="#car-loan">Car Loan</a></li>
              <li><a href="#education-loan">Education Loan</a></li>
              <li><a href="#business-loan">Business Loan</a></li>
            </ul>
          </div>

          {/* Support */}
          <div className="footer-section">
            <h3 className="footer-heading">Support</h3>
            <ul className="footer-links">
              <li><a href="#help-center">Help Center</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Service</a></li>
              <li><a href="#security">Security</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer-section newsletter">
            <h3 className="footer-heading">Stay Updated</h3>
            <p className="newsletter-text">
              Get the latest updates on new loan products and financial tips.
            </p>
            <form onSubmit={handleSubscribe} className="newsletter-form">
              <div className="input-group">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="newsletter-input"
                  required
                />
                <button type="submit" className="newsletter-btn">
                  {isSubscribed ? '✅' : '📧'}
                </button>
              </div>
            </form>
            {isSubscribed && (
              <div className="subscription-success">
                🎉 Thank you for subscribing!
              </div>
            )}
          </div>

        </div>

        {/* Contact Info Bar */}
        <div className="contact-bar">
          <div className="contact-item">
            <span className="contact-icon">📞</span>
            <div className="contact-info">
              <span className="contact-label">Call Us</span>
              <span className="contact-value">+1 (555) 123-4567</span>
            </div>
          </div>
          <div className="contact-item">
            <span className="contact-icon">✉️</span>
            <div className="contact-info">
              <span className="contact-label">Email Us</span>
              <span className="contact-value">support@quickloanpro.com</span>
            </div>
          </div>
          <div className="contact-item">
            <span className="contact-icon">🕒</span>
            <div className="contact-info">
              <span className="contact-label">Working Hours</span>
              <span className="contact-value">Mon-Fri: 9AM-6PM</span>
            </div>
          </div>
          <div className="contact-item">
            <span className="contact-icon">📍</span>
            <div className="contact-info">
              <span className="contact-label">Visit Us</span>
              <span className="contact-value">123 Finance Street, Banking City</span>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <div className="copyright">
              <p>&copy; 2024 QuickLoan Pro. All rights reserved.</p>
            </div>
            <div className="footer-bottom-links">
              <a href="#privacy">Privacy Policy</a>
              <a href="#terms">Terms of Service</a>
              <a href="#cookies">Cookie Policy</a>
              <a href="#disclaimer">Disclaimer</a>
            </div>
            <div className="security-badge">
              <span className="security-icon">🔒</span>
              <span>256-bit SSL Encrypted</span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  )
}

export default Footer