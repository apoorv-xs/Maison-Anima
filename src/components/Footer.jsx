import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="luxury-footer">
      <div className="footer-container font-sans">
        <div className="footer-brand-col">
          <div className="footer-logo">ANIMA</div>
          <p className="footer-tagline">
            Vegetable-tanned Tuscan calfskin, solid brass hardware, and hand-stitched saddlery from Florence.
          </p>
        </div>
        
        <div className="footer-links-grid">
          <div className="links-col">
            <span className="links-title">Maison</span>
            <Link to="/">House</Link>
            <Link to="/collections">Runway</Link>
            <Link to="/customizer">Atelier Customizer</Link>
            <Link to="/journal">Maison Journal</Link>
          </div>
          
          <div className="links-col">
            <span className="links-title">Services</span>
            <a href="#">Exclusive Gifting</a>
            <a href="#">Virtual Appointment</a>
            <a href="#">Maison Care</a>
          </div>
          
          <div className="links-col">
            <span className="links-title">Legal</span>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms & Conditions</a>
            <a href="#">Accessibility</a>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom font-sans">
        <span>© 2026 Maison Anima. Florence, Italy.</span>
        <span>
          Private Client Services ·{' '}
          <a
            href="https://apoorv.qzz.io"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: '3px' }}
          >
            Built by Apoorv A S
          </a>
        </span>
      </div>
    </footer>
  );
}

export default Footer;
