// src/pages/Home.jsx - BEGINNER VERSION
import { Link } from 'react-router-dom';
import { Award, Clock, Heart, Sparkles, ArrowRight,ShieldCheck,FileText } from 'lucide-react';
import './Home.css';

function Home() {
  // Features data
  const features = [
    {
      icon: <Award size={40} />,
      title: 'Expert Dermatologists',
      description: 'Board-certified doctors with years of experience'
    },
    {
      icon: <Sparkles size={40} />,
      title: 'Advanced Technology',
      description: 'Latest treatments and equipment for best results'
    },
    {
      icon: <Heart size={40} />,
      title: 'Personalized Care',
      description: 'Custom treatment plans for your unique skin'
    },
    {
      icon: <Clock size={40} />,
      title: 'Easy Booking',
      description: 'Quick online scheduling at your convenience'
    },
    {
      icon: <ShieldCheck size={40} />,
      title: 'Safety First',
      description: 'Strict hygiene protocols for your peace of mind'
    },
    {
      icon: <FileText size={40} />,
      title: 'Digital Skin Reports',
      description: 'Access your consultation notes, treatment history, and progress online.'
    }

  ];

  // Testimonials data
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      treatment: 'Acne Treatment',
      text: 'Dr. Skin transformed my skin! Professional, caring, and amazing results.',
      rating: 5
    },
    {
      id: 2,
      name: 'Michael Chen',
      treatment: 'Anti-Aging',
      text: 'Best dermatologist in town. The staff is friendly and the clinic is spotless.',
      rating: 5
    }
  ];

  return (
    <div className="home-page">
      
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">
                Your Journey to <span className="gradient-text">Radiant Skin</span> Starts Here
              </h1>
              <p className="hero-subtitle">
                Experience transformative dermatology care with cutting-edge treatments 
                and compassionate experts dedicated to your skin health.
              </p>
              <div className="hero-buttons">
                <Link to="/skin-quiz" className="btn btn-primary">
                  Take Skin Quiz
                  <Sparkles size={18} />
                </Link>
                <Link to="/booking" className="btn btn-secondary">
                  Booking
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
            
            <div className="hero-image">
              <div className="hero-placeholder">
                <Sparkles size={80} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section features-section">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Why Choose Dr. Skin</h2>
            <p className="section-subtitle">Excellence in dermatology care</p>
          </div>
          
          {/* Using .map() to display features - REACT SKILL */}
          <div className="features-grid grid grid-2">
            {features.map((feature, index) => (
              <div key={index} className="feature-card card">
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="section services-preview">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Popular Treatments</h2>
            <p className="section-subtitle">Discover our most sought-after services</p>
          </div>

          <div className="services-grid grid grid-3">
            <div className="service-preview-card card">
              <div className="service-icon">🌟</div>
              <h3>Acne Treatment</h3>
              <p>Clear, healthy skin with advanced acne solutions</p>
              <span className="price">From 1500</span>
            </div>

            <div className="service-preview-card card">
              <div className="service-icon">✨</div>
              <h3>Anti-Aging</h3>
              <p>Rejuvenate and restore youthful appearance</p>
              <span className="price">From 2500</span>
            </div>

            <div className="service-preview-card card">
              <div className="service-icon">💎</div>
              <h3>Laser Treatment</h3>
              <p>Advanced laser therapy for various skin concerns</p>
              <span className="price">From 3000</span>
            </div>
          </div>

          <div className="text-center mt-4">
            <Link to="/services" className="btn btn-outline">
              View All Services
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section testimonials-section bg-gray">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">What Our Patients Say</h2>
            <p className="section-subtitle">Real results, real stories</p>
          </div>

          {/* Using .map() for testimonials - REACT SKILL */}
          <div className="testimonials-grid grid grid-2">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="testimonial-card card">
                <div className="stars">
                  {'⭐'.repeat(testimonial.rating)}
                </div>
                <p className="testimonial-text">"{testimonial.text}"</p>
                <div className="testimonial-author">
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.treatment}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content text-center">
            <h2>Ready to Transform Your Skin?</h2>
            <p>Book your consultation today and take the first step towards healthier, more beautiful skin.</p>
            <div className="cta-buttons">
              <Link to="/skin-quiz" className="btn btn-primary btn-lg">
                Start Your Journey
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;