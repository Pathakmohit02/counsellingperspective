import React from 'react';
import './MentalHealth.css';

const MentalHealth = () => {
  return (
    <div className="mental-health-section">
      <div className="mental-health-header">
        
        <h2>Mental Health</h2>
        <p>We provide a holistic approach to help clients manage and heal from various mental health challenges, using a blend of evidence-based and complementary techniques for effective treatment. Discover more about the mental health issues you may be facing here.</p>
      </div>
      <div className="mental-health-cards">
        <div className="mental-health-card">
          <img src="/mood.jpeg" alt="Mood Disorders" className="card-image" />
          <h3>Mood Disorders</h3>
          <p>Mood disorders affect how you feel on a daily basis, causing ongoing sadness, hopelessness, or extreme mood swings, as seen in Bipolar Disorder. These conditions can make it hard to enjoy life, manage responsibilities, and maintain relationships. Common mood disorders include Depression, Dysthymia, and Bipolar Disorder, which can all be managed with treatment and support.</p>
        </div>
        <div className="mental-health-card">
          <img src="/eat.webp" alt="Eating Disorders" className="card-image" />
          <h3>Eating Disorders</h3>
          <p>Eating disorders are serious mental health conditions that deeply affect eating habits and body image. They can involve restrictive eating, binging, or purging, and often have severe physical, emotional, and social consequences. Common eating disorders include Anorexia Nervosa, Bulimia Nervosa, and Binge Eating Disorder, which usually require professional support to manage and treat.</p>
        </div>
        <div className="mental-health-card">
          <img src="/dis.jpeg" alt="Anxiety Disorders" className="card-image" />
          <h3>Anxiety Disorders</h3>
          <p>Anxiety disorders involve persistent worry, fear, or nervousness that disrupt daily life and make functioning difficult. These overwhelming feelings can lead to avoidance and impact social interactions. Common types include Generalized Anxiety Disorder (GAD), Obsessive-Compulsive Disorder (OCD), Post-Traumatic Stress Disorder (PTSD), Panic Attacks, and Phobias.</p>
        </div>
      </div>
    </div>
  );
};

export default MentalHealth;
