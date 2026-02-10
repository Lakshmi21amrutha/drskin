// routes/contact.js
const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const { authenticate, isAdmin } = require('../middleware/auth');

const router = express.Router();
const contactsPath = path.join(__dirname, '../data/contacts.json');

// Helper functions
const readContacts = async () => {
  const data = await fs.readFile(contactsPath, 'utf8');
  return JSON.parse(data);
};

const writeContacts = async (contacts) => {
  await fs.writeFile(contactsPath, JSON.stringify(contacts, null, 2));
};

// Submit contact form (Public - Anyone can submit)
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ message: 'Please provide name, email, and message' });
    }

    const contacts = await readContacts();

    const newContact = {
      id: Date.now().toString(),
      name,
      email,
      phone: phone || '',
      subject: subject || 'General Inquiry',
      message,
      status: 'new',
      createdAt: new Date().toISOString()
    };

    contacts.push(newContact);
    await writeContacts(contacts);

    res.status(201).json({
      message: 'Contact form submitted successfully',
      contact: newContact
    });
  } catch (error) {
    console.error('Contact submission error:', error);
    res.status(500).json({ message: 'Server error while submitting contact form' });
  }
});

// Get all contacts (Admin only)
router.get('/', authenticate, isAdmin, async (req, res) => {
  try {
    const contacts = await readContacts();
    res.json({ contacts });
  } catch (error) {
    console.error('Get contacts error:', error);
    res.status(500).json({ message: 'Server error while fetching contacts' });
  }
});

// Update contact status (Admin only)
router.patch('/:id', authenticate, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ message: 'Please provide status' });
    }

    const contacts = await readContacts();
    const contactIndex = contacts.findIndex(c => c.id === id);

    if (contactIndex === -1) {
      return res.status(404).json({ message: 'Contact not found' });
    }

    contacts[contactIndex].status = status;
    contacts[contactIndex].updatedAt = new Date().toISOString();
    await writeContacts(contacts);

    res.json({
      message: 'Contact updated successfully',
      contact: contacts[contactIndex]
    });
  } catch (error) {
    console.error('Update contact error:', error);
    res.status(500).json({ message: 'Server error while updating contact' });
  }
});

// Delete contact (Admin only)
router.delete('/:id', authenticate, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const contacts = await readContacts();
    const filteredContacts = contacts.filter(c => c.id !== id);

    if (contacts.length === filteredContacts.length) {
      return res.status(404).json({ message: 'Contact not found' });
    }

    await writeContacts(filteredContacts);
    res.json({ message: 'Contact deleted successfully' });
  } catch (error) {
    console.error('Delete contact error:', error);
    res.status(500).json({ message: 'Server error while deleting contact' });
  }
});

module.exports = router;