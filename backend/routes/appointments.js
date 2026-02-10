// routes/appointments.js
const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const { authenticate, isAdmin } = require('../middleware/auth');

const router = express.Router();
const appointmentsPath = path.join(__dirname, '../data/appointments.json');

const readAppointments = async () => {
  try {
    const data = await fs.readFile(appointmentsPath, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
};

const writeAppointments = async (data) => {
  await fs.writeFile(appointmentsPath, JSON.stringify(data, null, 2));
};

// GET all (admin only)
router.get('/', authenticate, isAdmin, async (req, res) => {
  const appointments = await readAppointments();
  res.json({ bookings: appointments });
});

// PATCH confirm / update status
router.patch('/:id/status', authenticate, isAdmin, async (req, res) => {
  const { status } = req.body; // 'confirmed', 'cancelled', etc.
  if (!status) return res.status(400).json({ message: 'Status required' });

  let appointments = await readAppointments();
  const index = appointments.findIndex(a => a.id === req.params.id);

  if (index === -1) return res.status(404).json({ message: 'Booking not found' });

  appointments[index].status = status;
  appointments[index].updatedAt = new Date().toISOString();

  await writeAppointments(appointments);
  res.json({ message: `Booking ${status}`, booking: appointments[index] });
});

module.exports = router;