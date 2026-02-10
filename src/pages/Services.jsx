// src/pages/Services.jsx - WITH FILTERING (REACT SKILL: Array Methods)
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, IndianRupee, Search } from 'lucide-react';
import './Services.css';

function Services() {
  // All services data
  const allServices = [
    {
      id: 1,
      name: 'Acne Treatment',
      category: 'medical',
      description: 'Advanced treatments for clear, healthy skin. Our comprehensive acne solutions target the root causes.',
      price: 'From 1500',
      duration: '45 min',
      icon: '🌟'
    },
    {
      id: 2,
      name: 'Anti-Aging Therapy',
      category: 'cosmetic',
      description: 'Rejuvenate and restore youthful appearance with cutting-edge anti-aging treatments.',
      price: 'From 2500',
      duration: '60 min',
      icon: '✨'
    },
    {
      id: 3,
      name: 'Skin Laser Treatment',
      category: 'cosmetic',
      description: 'State-of-the-art laser technology for various skin concerns including scars and pigmentation.',
      price: 'From 3000',
      duration: '90 min',
      icon: '💎'
    },
    {
      id: 4,
      name: 'Chemical Peels',
      category: 'cosmetic',
      description: 'Exfoliate and renew your skin with professional-grade chemical peels.',
      price: 'From 1800',
      duration: '45 min',
      icon: '🧴'
    },
    {
      id: 5,
      name: 'Eczema Treatment',
      category: 'medical',
      description: 'Specialized care for eczema and other inflammatory skin conditions.',
      price: 'From 1600',
      duration: '50 min',
      icon: '🩺'
    },
    {
      id: 6,
      name: 'Skin Cancer Screening',
      category: 'medical',
      description: 'Comprehensive screening and early detection of skin abnormalities.',
      price: 'From 3000',
      duration: '30 min',
      icon: '🔍'
    },
    {
      id: 7,
      name: 'Hydration Therapy',
      category: 'cosmetic',
      description: 'Deeply moisturizes and revitalizes dry, dehydrated skin.',
      price: 'From 1800',
      duration: '45 min',
      icon: '💧'
    },
    {
      id: 8,
      name: 'Gentle Care Treatment',
      category: 'medical',
      description: 'Specially formulated treatments for sensitive skin to reduce irritation and redness.',
      price: 'From 1200',
      duration: '30 min',
      icon: '🔍'
    },
    {
      id: 9,
      name: 'Balancing Treatment',
      category: 'cosmetic',
      description: 'Balances oil and moisture for combination skin types.',
      price: 'From 1500',
      duration: '45 min',
      icon: '⚖️'
    }
  ];

  // State management - REACT SKILL
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter services by category - ARRAY FILTER METHOD
  const filterByCategory = (services) => {
    if (selectedCategory === 'all') {
      return services;
    }
    return services.filter(service => service.category === selectedCategory);
  };

  // Filter services by search query - ARRAY FILTER METHOD
  const filterBySearch = (services) => {
    if (searchQuery === '') {
      return services;
    }
    return services.filter(service =>
      service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  // Apply both filters - COMBINING FILTERS
  const filteredServices = filterBySearch(filterByCategory(allServices));

  return (
    <div className="services-page">
      
      {/* Hero Section */}
      <section className="services-hero">
        <div className="container">
          <h1 className="page-title">Our Services</h1>
          <p className="page-subtitle">
            Comprehensive dermatology treatments tailored to your needs
          </p>
        </div>
      </section>

      {/* Filters Section */}
      <section className="section">
        <div className="container">
          
          {/* Search Bar */}
          <div className="filters-container">
            <div className="search-box">
              <Search size={20} />
              <input
                type="text"
                placeholder="Search services..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Category Buttons */}
            <div className="category-filters">
              <button
                className={`filter-btn ${selectedCategory === 'all' ? 'active' : ''}`}
                onClick={() => setSelectedCategory('all')}
              >
                All Services
              </button>
              <button
                className={`filter-btn ${selectedCategory === 'medical' ? 'active' : ''}`}
                onClick={() => setSelectedCategory('medical')}
              >
                Medical
              </button>
              <button
                className={`filter-btn ${selectedCategory === 'cosmetic' ? 'active' : ''}`}
                onClick={() => setSelectedCategory('cosmetic')}
              >
                Cosmetic
              </button>
            </div>
          </div>

          {/* Results Count */}
          <p className="results-count">
            Showing {filteredServices.length} service{filteredServices.length !== 1 ? 's' : ''}
          </p>

          {/* Services Grid - Using .map() to display filtered results */}
          <div className="services-grid grid grid-2">
            {filteredServices.map((service) => (
              <div key={service.id} className="service-card card">
                <div className="service-icon-large">{service.icon}</div>
                
                <div className="service-header">
                  <h3>{service.name}</h3>
                  <span className="service-category">{service.category}</span>
                </div>

                <p className="service-description">{service.description}</p>

                <div className="service-meta">
                  <div className="meta-item">
                    <Clock size={18} />
                    <span>{service.duration}</span>
                  </div>
                  <div className="meta-item">
                    <IndianRupee size={18} />
                    <span>{service.price}</span>
                  </div>
                </div>

                <Link to="/booking" className="btn btn-primary">
                  Book Now
                </Link>
              </div>
            ))}
          </div>

          {/* No Results Message - CONDITIONAL RENDERING */}
          {filteredServices.length === 0 && (
            <div className="no-results">
              <p>No services found matching your search.</p>
              <button 
                className="btn btn-secondary"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
              >
                Clear Filters
              </button>
            </div>
          )}

        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content text-center">
            <h2>Not Sure Which Treatment is Right for You?</h2>
            <p>Take our quick skin quiz to get personalized recommendations</p>
            <Link to="/skin-quiz" className="btn btn-primary btn-lg">
              Take Skin Quiz
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Services;