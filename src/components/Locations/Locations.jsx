import React from 'react';
import './Locations.css';

const Locations = () => {
  return (
    <div className="locations-section">
      <div className="locations-header">
        <div className="heart-icon">❤</div> {/* Placeholder for heart icon */}
        <h2>Find Our Location Nearest You</h2>
        <p>Visit one of our locations in Singapore</p>
      </div>
      <div className="location-cards-container">
        <div className="location-card yellow-card">
          <div className="location-icon">📍</div>
          <h3>Raffles Place</h3>
          <p>9 Raffles Place Republic Plaza I, 9th Floor<br />Singapore 048619</p>
        </div>
        <div className="location-card pink-card">
          <div className="location-icon">📍</div>
          <h3>Joo Chiat</h3>
          <p>291 Joo Chiat Road #05-02<br />Singapore 427543</p>
        </div>
      </div>
      <div className="contact-info">
        <p>Reach out for support anytime between <span>7:30 AM and 9:00 PM</span> via WhatsApp at <span>+65 9853 7253</span> or <span>+65 9636 8060</span></p>
      </div>
    </div>
  );
};

export default Locations;
