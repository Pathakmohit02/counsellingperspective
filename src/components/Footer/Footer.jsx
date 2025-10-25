import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        <div className="footer-column brand-info">
          <div className="logo">
            <img src="/logo.png" alt="Counseling Perspective Logo" /> {/* Placeholder for logo */}
            <span>COUNSELING PERSPECTIVE</span>
          </div>
          <div className="association-badges">
            <div className="badge">
              {/* Placeholder for American Psychological Association logo */}
              <h3>AMERICAN <br/> PSYCHOLOGICAL <br/> ASSOCIATION</h3>
            </div>
            <div className="badge">
              {/* Placeholder for EMDR Singapore logo */}
              <h3>EMDR <br/> SINGAPORE</h3>
            </div>
            <div className="badge">
              {/* Placeholder for Singapore Psychological Society logo */}
              <h3>Singapore Psychological <br/> Society <br/> (Established 1979)</h3>
            </div>
          </div>
        </div>

        <div className="footer-column location-links">
          <h3>OUR LOCATIONS:</h3>
          <h4>Counseling Perspective at Raffles Place</h4>
          <p>9 Raffles Place<br />Republic Plaza I, 9th Floor<br />Singapore 048619</p>
          <h4>Counseling Perspective at Joo Chiat</h4>
          <p>291 Joo Chiat Road #05-02<br />Singapore 427543</p>
          <p>Call/Whatsapp: <span>+65 9853 7253</span> or <span>+65 9636 8060</span></p>
          <p>Email: <a href="mailto:info@counselingperspective.com">info@counselingperspective.com</a></p>
          <a href="#data-privacy-policy">Data Privacy Policy</a>
          <div className="social-icons">
            {/* Placeholders for social media icons */}
            <a href="#"><i className="fab fa-phone"></i></a>
            <a href="#"><i className="fab fa-envelope"></i></a>
            <a href="#"><i className="fab fa-whatsapp"></i></a>
            <a href="#"><i className="fab fa-facebook-f"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
          </div>
        </div>

        <div className="footer-column quick-links">
          <h3>THERAPISTS</h3>
          <ul>
            <li><a href="#services">SERVICES</a></li>
            <li><a href="#mental-health">MENTAL HEALTH</a></li>
            <li><a href="#treatments">TREATMENTS</a></li>
            <li><a href="#blog">BLOG</a></li>
            <li><a href="#contact">CONTACT & BOOKINGS</a></li>
          </ul>
        </div>

        <div className="footer-column newsletter">
          <h3>Newsletter</h3>
          <input type="email" placeholder="Email Address" />
          <button>SUBSCRIBE</button>
          <div className="privacy-terms">
            {/* Placeholder for privacy-terms icon */}
            <span>Privacy - Terms</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
