import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-section">
      
      <div className="about-content">
        <div className="about-image-container">
          <img src="/about.webp" alt="Yi Shan" className="about-image" />
        </div>
        <div className="about-text-container">
        <h2>About Us</h2>
          <p>Thank you for visiting Counseling Perspective, your trusted partner in mental health and well-being. We offer a range of counselling services and wellness therapies tailored to meet your needs. Our two convenient locations at Raffles Place and Joo Chiat make it easy to access a therapist in Singapore in person. For those who cannot visit us, our online counselling service is available to both local and international clients, ensuring compassionate care wherever you are..</p>
          <p>Our holistic, client-centered approach considers the interconnectedness of mind, body, and spirit. We provide personalized therapy for men, women, children, teens, couples, and families, helping you navigate life’s challenges and find your path to well-being. Whether you’re facing stress, anxiety, relationship issues, or seeking personal growth, we’re dedicated to empowering you with the tools and insights needed to make informed decisions and achieve balance..</p>
          <p>At Counseling Perspective, we believe in the transformative power of therapy and are here to provide you with support on your journey to a healthier, more fulfilling life, every step of the way.</p>
          <button className="read-more-button">Read more</button>
        </div>
      </div>
    </div>
  );
};

export default About;
