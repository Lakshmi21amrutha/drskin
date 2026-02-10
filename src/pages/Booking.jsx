// src/pages/Booking.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import {
  Calendar,
  Clock,
  User,
  Sparkles,
  HelpCircle,
  Mail,
  Phone,
  MessageSquare,
  X,
  Info
} from 'lucide-react';

import { isLoggedIn, getAuthHeaders, getUser } from '../utils/auth';
import './Booking.css';

function Booking() {
  const navigate = useNavigate();
  const currentUser = getUser();

  /* -------------------- STATE -------------------- */
  const [formData, setFormData] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    phone: '',
    date: '',
    time: '',
    service: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [activeTooltip, setActiveTooltip] = useState('');
  const [showInfoBanner, setShowInfoBanner] = useState(true);

  /* -------------------- AUTH CHECK -------------------- */
  useEffect(() => {
    if (!isLoggedIn()) {
      toast.error('Please login to book an appointment');
      setTimeout(() => navigate('/auth'), 1500);
    }
  }, [navigate]);

  /* -------------------- STATIC DATA -------------------- */
  const services = [
    'Acne Treatment',
    'Anti-Aging Therapy',
    'Skin Laser Treatment',
    'Chemical Peels',
    'Eczema Treatment',
    'Skin Cancer Screening',
    'Hydration Therapy',
    'Balance Treatment'
  ];

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
  ];

  const tooltips = {
    name: 'Enter your full legal name as it appears on your ID',
    email: 'We\'ll send appointment confirmation and reminders to this email',
    phone: 'Required for appointment confirmation calls and updates',
    date: 'Choose your preferred appointment date ',
    time: 'Select from available time slots',
    service: 'Choose the dermatology service you need',
    message: 'Share any specific concerns, allergies, or questions for the doctor'
  };

  /* -------------------- HANDLERS -------------------- */
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name required';
    if (!formData.email.trim()) newErrors.email = 'Email required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.phone.trim()) newErrors.phone = 'Phone required';
    else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) newErrors.phone = 'Invalid phone number';
    if (!formData.date) newErrors.date = 'Date required';
    if (!formData.time) newErrors.time = 'Time required';
    if (!formData.service) newErrors.service = 'Service required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /* -------------------- SUBMIT -------------------- */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error('Fill all required fields correctly');
      return;
    }

    setLoading(true);

    try {
      await axios.post(
        'http://localhost:5000/api/appointments',
        formData,
        {
          headers: {
            ...getAuthHeaders(),
            'Content-Type': 'application/json'
          }
        }
      );

      toast.success('🎉 Appointment booked successfully');

      setFormData({
        name: currentUser?.name || '',
        email: currentUser?.email || '',
        phone: '',
        date: '',
        time: '',
        service: '',
        message: ''
      });

    } catch (error) {
      console.error(error);

      if (error.response?.status === 403) {
        toast.error('Access denied. Login again.');
        navigate('/auth');
      } else {
        toast.error('Booking failed');
      }
    } finally {
      setLoading(false);
    }
  };

  const toggleTooltip = (field) => {
    setActiveTooltip(activeTooltip === field ? '' : field);
  };

  /* -------------------- UI -------------------- */
  return (
    <div className="booking-page">

      {/* HERO */}
      <section className="booking-hero">
        <Sparkles size={48} className="hero-icon" />
        <h1>Book Your Appointment</h1>
        <p>Schedule your skin consultation with our expert dermatologists</p>
      </section>

      <section className="booking-section">
        <div className="booking-layout">

          {/* LEFT SIDE - INFO BANNER */}
          <div className="booking-sidebar">
            {showInfoBanner && (
              <div className="booking-info-banner">
                <div className="banner-header">
                  <Info size={20} />
                  <h3>Notes</h3>
                  <button 
                    className="banner-close"
                    onClick={() => setShowInfoBanner(false)}
                    aria-label="Close"
                  >
                    <X size={18} />
                  </button>
                </div>
                
                <div className="banner-content">
                  <p className="banner-welcome">
                    <strong>Welcome to DrSkin!</strong><p> We’re happy to assist you with a smooth and comfortable booking experience.</p>
                  </p>
                  
                  <p className="banner-text">
                    Please fill out the appointment form carefully.
                  </p>

                  <ul className="banner-list">
                    <li>📅 Schedule early to get your preferred time slot.</li>
                    <li>⏰ Please arrive 10 minutes before your appointment.</li>
                    <li>📝 You can reschedule or cancel up to 24 hours in advance.</li>
                    <li>💬 If you have any questions, feel free to reach out!</li>
                  </ul>

                  <div className="banner-help">
                    <strong>Support:</strong> Call us at 9988127633
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT SIDE - FORM */}
          <form className="booking-form" onSubmit={handleSubmit}>
            <h2 className="form-title">Appointment Details</h2>

            {/* NAME */}
            <div className="form-group">
              <label>
                <User size={18} className="label-icon" />
                Full Name *
                <HelpCircle 
                  onClick={() => toggleTooltip('name')} 
                  size={16} 
                  className="help-icon"
                />
              </label>
              {activeTooltip === 'name' && (
                <div className="tooltip">{tooltips.name}</div>
              )}
              <input 
                name="name" 
                value={formData.name} 
                onChange={handleChange}
                className={errors.name ? 'error' : ''}
                placeholder="John Doe"
              />
              {errors.name && <span className="error-message">{errors.name}</span>}
            </div>

            {/* EMAIL */}
            <div className="form-group">
              <label>
                <Mail size={18} className="label-icon" />
                Email Address *
                <HelpCircle 
                  onClick={() => toggleTooltip('email')} 
                  size={16} 
                  className="help-icon"
                />
              </label>
              {activeTooltip === 'email' && (
                <div className="tooltip">{tooltips.email}</div>
              )}
              <input 
                name="email" 
                type="email"
                value={formData.email} 
                onChange={handleChange}
                className={errors.email ? 'error' : ''}
                placeholder="john@example.com"
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            {/* PHONE */}
            <div className="form-group">
              <label>
                <Phone size={18} className="label-icon" />
                Phone Number *
                <HelpCircle 
                  onClick={() => toggleTooltip('phone')} 
                  size={16} 
                  className="help-icon"
                />
              </label>
              {activeTooltip === 'phone' && (
                <div className="tooltip">{tooltips.phone}</div>
              )}
              <input 
                name="phone" 
                type="tel"
                value={formData.phone} 
                onChange={handleChange}
                className={errors.phone ? 'error' : ''}
                placeholder="(123) 456-7890"
              />
              {errors.phone && <span className="error-message">{errors.phone}</span>}
            </div>

            {/* DATE & TIME */}
            <div className="form-row">
              <div className="form-group">
                <label>
                  <Calendar size={18} className="label-icon" />
                  Date *
                  <HelpCircle 
                    onClick={() => toggleTooltip('date')} 
                    size={16} 
                    className="help-icon"
                  />
                </label>
                {activeTooltip === 'date' && (
                  <div className="tooltip">{tooltips.date}</div>
                )}
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  min={new Date().toISOString().split('T')[0]}
                  className={errors.date ? 'error' : ''}
                />
                {errors.date && <span className="error-message">{errors.date}</span>}
              </div>

              <div className="form-group">
                <label>
                  <Clock size={18} className="label-icon" />
                  Time *
                  <HelpCircle 
                    onClick={() => toggleTooltip('time')} 
                    size={16} 
                    className="help-icon"
                  />
                </label>
                {activeTooltip === 'time' && (
                  <div className="tooltip">{tooltips.time}</div>
                )}
                <select 
                  name="time" 
                  value={formData.time} 
                  onChange={handleChange}
                  className={errors.time ? 'error' : ''}
                >
                  <option value="">Select time</option>
                  {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
                {errors.time && <span className="error-message">{errors.time}</span>}
              </div>
            </div>

            {/* SERVICE */}
            <div className="form-group">
              <label>
                <Sparkles size={18} className="label-icon" />
                Service *
                <HelpCircle 
                  onClick={() => toggleTooltip('service')} 
                  size={16} 
                  className="help-icon"
                />
              </label>
              {activeTooltip === 'service' && (
                <div className="tooltip">{tooltips.service}</div>
              )}
              <select 
                name="service" 
                value={formData.service} 
                onChange={handleChange}
                className={errors.service ? 'error' : ''}
              >
                <option value="">Select service</option>
                {services.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              {errors.service && <span className="error-message">{errors.service}</span>}
            </div>

            {/* MESSAGE */}
            <div className="form-group">
              <label>
                <MessageSquare size={18} className="label-icon" />
                Additional Notes (Optional)
                <HelpCircle 
                  onClick={() => toggleTooltip('message')} 
                  size={16} 
                  className="help-icon"
                />
              </label>
              {activeTooltip === 'message' && (
                <div className="tooltip">{tooltips.message}</div>
              )}
              <textarea
                name="message"
                placeholder="Share any specific concerns, allergies, or questions..."
                value={formData.message}
                onChange={handleChange}
                rows={4}
              />
            </div>

            {/* SUBMIT */}
            <button 
              type="submit"
              disabled={loading}
              className={loading ? 'loading' : ''}
            >
              {loading ? 'Booking...' : 'Book Appointment'}
            </button>

          </form>
        </div>
      </section>
    </div>
  );
}

export default Booking;