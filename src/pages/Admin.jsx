import { useState, useEffect } from 'react';
import axios from 'axios'; // Make sure axios is installed: npm install axios
import { bookingAPI, contactAPI } from '../utils/api'; // Keep your existing API helpers

function Admin() {
  const [bookings, setBookings] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [services, setServices] = useState([]);
  const [activeTab, setActiveTab] = useState('bookings');

  // Form state for new service
  const [newService, setNewService] = useState({
    name: '',
    description: '',
    price: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      // Bookings
      const bookingsResult = await bookingAPI.getAll();
      setBookings(bookingsResult.bookings || []);

      // Contacts
      const contactsResult = await contactAPI.getAll();
      setContacts(contactsResult.contacts || []);

      // Services (direct axios call - adjust URL if needed)
      const servicesRes = await axios.get('http://localhost:5000/api/services');
      setServices(servicesRes.data || []);
    } catch (error) {
      console.error('Fetch error:', error);
      alert('Failed to load data. Please check if you are logged in as admin.');
    }
  };

  // Confirm booking
  const handleConfirmBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to confirm this appointment?')) return;

    try {
      await axios.patch(`http://localhost:5000/api/appointments/${bookingId}/status`, {
        status: 'confirmed'
      });
      fetchData(); // Refresh list
      alert('Appointment confirmed successfully!');
    } catch (err) {
      alert('Failed to confirm appointment');
      console.error(err);
    }
  };

  // Add new service
  const handleAddService = async () => {
    if (!newService.name || !newService.description) {
      alert('Service Name and Description are required!');
      return;
    }

    try {
      await axios.post('http://localhost:5000/api/services', newService);
      setNewService({ name: '', description: '', price: '' });
      fetchData(); // Refresh services
      alert('Service added successfully!');
    } catch (err) {
      alert('Failed to add service');
      console.error(err);
    }
  };

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>

      <div className="tabs">
        <button 
          className={activeTab === 'bookings' ? 'active' : ''}
          onClick={() => setActiveTab('bookings')}
        >
          Bookings ({bookings.length})
        </button>
        <button 
          className={activeTab === 'contacts' ? 'active' : ''}
          onClick={() => setActiveTab('contacts')}
        >
          Contacts ({contacts.length})
        </button>
        <button 
          className={activeTab === 'services' ? 'active' : ''}
          onClick={() => setActiveTab('services')}
        >
          Services ({services.length})
        </button>
      </div>

      {/* BOOKINGS TAB */}
      {activeTab === 'bookings' && (
        <div className="bookings-list">
          <h2>All Bookings</h2>
          {bookings.length === 0 ? (
            <p>No bookings found.</p>
          ) : (
            bookings.map(booking => (
              <div key={booking.id} className="booking-card">
                <p><strong>Name:</strong> {booking.userName}</p>
                <p><strong>Email:</strong> {booking.userEmail}</p>
                <p><strong>Phone:</strong> {booking.userPhone || '—'}</p>
                <p><strong>Service:</strong> {booking.service}</p>
                <p><strong>Date:</strong> {booking.date}</p>
                <p><strong>Time:</strong> {booking.time}</p>
                <p>
                  <strong>Status:</strong>{' '}
                  <span className={`status ${booking.status?.toLowerCase() || 'pending'}`}>
                    {booking.status || 'Pending'}
                  </span>
                </p>
                {booking.notes && <p><strong>Notes:</strong> {booking.notes}</p>}

                {(booking.status || 'pending').toLowerCase() === 'pending' && (
                  <button
                    className="confirm-btn"
                    onClick={() => handleConfirmBooking(booking.id)}
                  >
                    Confirm Appointment
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {/* CONTACTS TAB */}
      {activeTab === 'contacts' && (
        <div className="contacts-list">
          <h2>All Contacts / Inquiries</h2>
          {contacts.length === 0 ? (
            <p>No contact inquiries yet.</p>
          ) : (
            contacts.map(contact => (
              <div key={contact.id} className="contact-card">
                <p><strong>Name:</strong> {contact.name}</p>
                <p><strong>Email:</strong> {contact.email}</p>
                <p><strong>Phone:</strong> {contact.phone || '—'}</p>
                <p><strong>Subject:</strong> {contact.subject}</p>
                <p><strong>Message:</strong> {contact.message}</p>
                <p>
                  <strong>Status:</strong>{' '}
                  <span className={`status ${contact.status?.toLowerCase() || 'new'}`}>
                    {contact.status || 'New'}
                  </span>
                </p>

                <div className="reply-actions">
                  <button
                    className="reply-email"
                    onClick={() => {
                      const defaultMsg = `Dear ${contact.name},\n\nThank you for reaching out to Amrutha Clinic.\nWe have received your message regarding "${contact.subject}".\n\nWe will get back to you soon.\n\nBest regards,\nAmrutha Clinic Team`;
                      window.location.href = `mailto:${contact.email}?subject=Re: ${contact.subject}&body=${encodeURIComponent(defaultMsg)}`;
                    }}
                  >
                    Reply via Email
                  </button>

                  {contact.phone && (
                    <button
                      className="reply-whatsapp"
                      onClick={() => {
                        const msg = `Hello ${contact.name}, thank you for contacting Amrutha Clinic about "${contact.subject}". How can we help you further?`;
                        window.open(`https://wa.me/${contact.phone}?text=${encodeURIComponent(msg)}`, '_blank');
                      }}
                    >
                      Reply via WhatsApp
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* SERVICES TAB */}
      {activeTab === 'services' && (
        <div className="services-section">
          <h2>Manage Services</h2>

          <div className="services-grid">
            {services.length === 0 ? (
              <p>No services added yet.</p>
            ) : (
              services.map(service => (
                <div key={service.id || service.name} className="service-card">
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                  {service.price && <p className="price">₹{service.price}</p>}
                </div>
              ))
            )}
          </div>

          <div className="add-service-form">
            <h3>Add New Service</h3>
            <input
              type="text"
              placeholder="Service Name *"
              value={newService.name}
              onChange={e => setNewService({ ...newService, name: e.target.value })}
            />
            <textarea
              placeholder="Description *"
              value={newService.description}
              onChange={e => setNewService({ ...newService, description: e.target.value })}
            />
            <input
              type="number"
              placeholder="Price (₹) - optional"
              value={newService.price}
              onChange={e => setNewService({ ...newService, price: e.target.value })}
            />
            <button className="add-btn" onClick={handleAddService}>
              Add Service
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Admin;