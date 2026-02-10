// src/pages/About.jsx - BEGINNER VERSION
import { Award, Users, Heart, TrendingUp } from 'lucide-react';
import './About.css';

function About() {
  // Stats data
  const stats = [
    { icon: <Users size={40} />, number: '10,000+', label: 'Happy Patients' },
    { icon: <Award size={40} />, number: '15+', label: 'Years Experience' },
    { icon: <Heart size={40} />, number: '98%', label: 'Satisfaction Rate' },
    { icon: <TrendingUp size={40} />, number: '50+', label: 'Treatments' }
  ];

  // Team data
  const team = [
    {
      name: 'Dr. Sarah Johnson',
      title: 'Founder & Lead Dermatologist',
      specialty: 'Medical & Cosmetic Dermatology'
    },
    {
      name: 'Dr. Michael Chen',
      title: 'Cosmetic Dermatologist',
      specialty: 'Anti-Aging & Laser Treatments'
    }
  ];

  return (
    <div className="about-page">
      
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <h1 className="page-title">About Dr. Skin</h1>
          <p className="page-subtitle">
            Your trusted partner in comprehensive dermatological care
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section">
        <div className="container">
          <div className="mission-content">
            <div className="mission-text">
              <h2 className="section-title">Our Mission</h2>
              <p>
                At Dr. Skin, we believe that healthy, beautiful skin is not just about 
                appearance—it's about confidence, well-being, and quality of life.
              </p>
              <p>
                Our mission is to provide exceptional dermatological care using the latest 
                technology and evidence-based treatments, combined with a compassionate 
                approach that ensures every patient receives personalized care.
              </p>
            </div>
            <div className="mission-image">
              <div className="image-placeholder">
                <Heart size={80} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section stats-section bg-gray">
        <div className="container">
          <div className="stats-grid grid grid-2">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card card">
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="section-title">Meet Our Team</h2>
            <p className="section-subtitle">Expert dermatologists dedicated to your care</p>
          </div>
          <div className="team-grid grid grid-2">
            {team.map((member, index) => (
              <div key={index} className="team-card card">
                <div className="team-avatar">
                  <Award size={50} />
                </div>
                <h3>{member.name}</h3>
                <p className="team-title">{member.title}</p>
                <p className="team-specialty">{member.specialty}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section values-section bg-gray">
        <div className="container">
          <h2 className="section-title text-center mb-5">Our Values</h2>
          <div className="values-grid grid grid-3">
            <div className="value-card">
              <h4>Excellence</h4>
              <p>Maintaining the highest standards in dermatological care and patient service.</p>
            </div>
            <div className="value-card">
              <h4>Innovation</h4>
              <p>Staying at the forefront with cutting-edge treatments and technology.</p>
            </div>
            <div className="value-card">
              <h4>Compassion</h4>
              <p>Treating every patient with empathy, respect, and personalized attention.</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

export default About;