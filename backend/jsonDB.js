// backend/jsonDB.js - COMPLETE VERSION
const fs = require('fs');
const path = require('path');

// File paths
const DATA_DIR = path.join(__dirname, 'data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const APPOINTMENTS_FILE = path.join(DATA_DIR, 'appointments.json');
const CONTACTS_FILE = path.join(DATA_DIR, 'contacts.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  console.log('📁 Created data directory');
}

// Initialize files if they don't exist
const initFile = (filePath, defaultData = []) => {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify(defaultData, null, 2));
    console.log(`📄 Created ${path.basename(filePath)}`);
  }
};

initFile(USERS_FILE, []);
initFile(APPOINTMENTS_FILE, []);
initFile(CONTACTS_FILE, []);

// Helper functions
const readJSON = (filePath) => {
  try {
    const data = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error(`Error reading ${filePath}:`, error);
    return [];
  }
};

const writeJSON = (filePath, data) => {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    return true;
  } catch (error) {
    console.error(`Error writing ${filePath}:`, error);
    return false;
  }
};

// ============ USER OPERATIONS ============

const findUserByEmail = (email) => {
  const users = readJSON(USERS_FILE);
  return users.find(u => u.email.toLowerCase() === email.toLowerCase());
};

const findUserById = (id) => {
  const users = readJSON(USERS_FILE);
  return users.find(u => u.id === id);
};

const addUser = (userData) => {
  const users = readJSON(USERS_FILE);
  
  const newUser = {
    id: Date.now().toString(),
    name: userData.name,
    email: userData.email,
    password: userData.password,
    phone: userData.phone || '',
    createdAt: new Date().toISOString()
  };
  
  users.push(newUser);
  writeJSON(USERS_FILE, users);
  
  return newUser;
};

// ============ APPOINTMENT OPERATIONS ============

const addAppointment = (appointmentData) => {
  const appointments = readJSON(APPOINTMENTS_FILE);
  
  const newAppointment = {
    id: Date.now().toString(),
    userId: appointmentData.userId,
    name: appointmentData.name,
    email: appointmentData.email,
    phone: appointmentData.phone,
    date: appointmentData.date,
    time: appointmentData.time,
    service: appointmentData.service,
    message: appointmentData.message || '',
    status: 'pending',
    createdAt: new Date().toISOString()
  };
  
  appointments.push(newAppointment);
  writeJSON(APPOINTMENTS_FILE, appointments);
  
  console.log('✅ Appointment saved to file:', newAppointment.id);
  
  return newAppointment;
};

const getUserAppointments = (userId) => {
  const appointments = readJSON(APPOINTMENTS_FILE);
  return appointments.filter(a => a.userId === userId);
};

const getAllAppointments = () => {
  return readJSON(APPOINTMENTS_FILE);
};

const updateAppointmentStatus = (appointmentId, status) => {
  const appointments = readJSON(APPOINTMENTS_FILE);
  const index = appointments.findIndex(a => a.id === appointmentId);
  
  if (index === -1) return null;
  
  appointments[index].status = status;
  appointments[index].updatedAt = new Date().toISOString();
  
  writeJSON(APPOINTMENTS_FILE, appointments);
  
  return appointments[index];
};

const deleteAppointment = (appointmentId) => {
  const appointments = readJSON(APPOINTMENTS_FILE);
  const filtered = appointments.filter(a => a.id !== appointmentId);
  
  if (filtered.length === appointments.length) return false;
  
  writeJSON(APPOINTMENTS_FILE, filtered);
  return true;
};

// ============ CONTACT OPERATIONS ============

const addContact = (contactData) => {
  const contacts = readJSON(CONTACTS_FILE);
  
  const newContact = {
    id: Date.now().toString(),
    name: contactData.name,
    email: contactData.email,
    subject: contactData.subject,
    message: contactData.message,
    createdAt: new Date().toISOString()
  };
  
  contacts.push(newContact);
  writeJSON(CONTACTS_FILE, contacts);
  
  return newContact;
};

const getAllContacts = () => {
  return readJSON(CONTACTS_FILE);
};

// Export all functions
module.exports = {
  // User operations
  findUserByEmail,
  findUserById,
  addUser,
  
  // Appointment operations
  addAppointment,
  getUserAppointments,
  getAllAppointments,
  updateAppointmentStatus,
  deleteAppointment,
  
  // Contact operations
  addContact,
  getAllContacts
};