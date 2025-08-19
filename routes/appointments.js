
// Appointment routes for booking, viewing, updating, and cancelling appointments
const express = require('express');
const { createAppointment, getAppointments, updateStatus, cancelAppointment } = require('../controllers/appointmentController');
const { authMiddleware, patientOnly } = require('../middleware/auth');
const router = express.Router();

// Create appointment (protected, only accessible by patients)
router.post('/', authMiddleware, patientOnly, createAppointment);

// Get all appointments for the logged-in patient
router.get('/', authMiddleware, patientOnly, getAppointments);

// Update appointment status (e.g., confirm/cancel, protected, patient only)
router.patch('/:id/status', authMiddleware, patientOnly, updateStatus);

// Cancel appointment (protected, patient only)
router.patch('/:id/cancel', authMiddleware, patientOnly, cancelAppointment);

// Export the router for use in app.js
module.exports = router;
