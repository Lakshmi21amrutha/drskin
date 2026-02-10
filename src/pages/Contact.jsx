// src/pages/Contact.jsx
import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, HelpCircle } from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [activeTooltip, setActiveTooltip] = useState('');

  // Tooltip messages
  const tooltips = {
    name: 'Enter your full name so we can address you properly',
    email: 'Provide a valid email address where we can reach you',
    subject: 'Brief description of what your message is about',
    message: 'Share your questions, concerns, or feedback in detail'
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      toast.error('Please fill in all fields');
      return;
    }

    setLoading(true);

    try {
      await axios.post('http://localhost:5000/api/contact', formData);
      toast.success('Message sent successfully! We\'ll get back to you soon.');
      
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      toast.error('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const toggleTooltip = (field) => {
    setActiveTooltip(activeTooltip === field ? '' : field);
  };

  return (
    <div className="contact-page">
      
      <section className="contact-hero">
        <div className="container">
          <h1 className="page-title">Get In Touch</h1>
          <p className="page-subtitle">
            We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-container">
            
            <div className="contact-info">
              <h2>Contact Information</h2>
              <p className="contact-intro">
                Reach out to us through any of these channels
              </p>

              <div className="info-list">
                <div className="info-item">
                  <MapPin size={24} />
                  <div>
                    <h4>Address</h4>
                    <p>123 Medical Plaza<br />Healthcare District<br />New York, NY 10001</p>
                  </div>
                </div>

                <div className="info-item">
                  <Phone size={24} />
                  <div>
                    <h4>Phone</h4>
                    <p>+1 (555) 123-4567</p>
                    <p>+1 (555) 765-4321</p>
                  </div>
                </div>

                <div className="info-item">
                  <Mail size={24} />
                  <div>
                    <h4>Email</h4>
                    <p>info@drskin.com</p>
                    <p>support@drskin.com</p>
                  </div>
                </div>

                <div className="info-item">
                  <Clock size={24} />
                  <div>
                    <h4>Hours</h4>
                    <p>Mon - Fri: 9:00 AM - 6:00 PM</p>
                    <p>Sat: 10:00 AM - 4:00 PM</p>
                    <p>Sun: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-form-wrapper card">
              <h2>Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="contact-form">
                
                <div className="form-group">
                  <label>
                    Your Name *
                    <HelpCircle 
                      onClick={() => toggleTooltip('name')} 
                      size={16} 
                      className="help-icon"
                    />
                  </label>
                  {activeTooltip === 'name' && (
                    <div className="tooltip-message">{tooltips.name}</div>
                  )}
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                  />
                </div>

                <div className="form-group">
                  <label>
                    Your Email *
                    <HelpCircle 
                      onClick={() => toggleTooltip('email')} 
                      size={16} 
                      className="help-icon"
                    />
                  </label>
                  {activeTooltip === 'email' && (
                    <div className="tooltip-message">{tooltips.email}</div>
                  )}
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                  />
                </div>

                <div className="form-group">
                  <label>
                    Subject *
                    <HelpCircle 
                      onClick={() => toggleTooltip('subject')} 
                      size={16} 
                      className="help-icon"
                    />
                  </label>
                  {activeTooltip === 'subject' && (
                    <div className="tooltip-message">{tooltips.subject}</div>
                  )}
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder="How can we help?"
                  />
                </div>

                <div className="form-group">
                  <label>
                    Message *
                    <HelpCircle 
                      onClick={() => toggleTooltip('message')} 
                      size={16} 
                      className="help-icon"
                    />
                  </label>
                  {activeTooltip === 'message' && (
                    <div className="tooltip-message">{tooltips.message}</div>
                  )}
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Tell us more about your inquiry..."
                    rows="5"
                  />
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}

export default Contact;