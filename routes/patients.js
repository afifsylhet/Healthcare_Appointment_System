
// Patient routes for profile, appointments, and doctor schedule
const express = require('express');
const { authMiddleware, patientOnly } = require('../middleware/auth');
const { getProfile, updateProfile, getAppointments, bookAppointment, updateAppointment, cancelAppointment, getDoctorSchedule } = require('../controllers/patientController');
const router = express.Router();

// Get patient profile (protected, patient only)
router.get('/profile', authMiddleware, patientOnly, getProfile);

// Update patient profile (protected, patient only)
router.put('/profile', authMiddleware, patientOnly, updateProfile);


// Get all appointments for the logged-in patient
router.get('/appointments', authMiddleware, patientOnly, getAppointments);

// Get appointment history for the logged-in patient (sorted by date)
const { getAppointmentHistory } = require('../controllers/patientController');
router.get('/appointments/history', authMiddleware, patientOnly, getAppointmentHistory);

// Book a new appointment (protected, patient only)
router.post('/appointments', authMiddleware, patientOnly, bookAppointment);

// Update an existing appointment (protected, patient only)
router.patch('/appointments/:id', authMiddleware, patientOnly, updateAppointment);

// Cancel an appointment (protected, patient only)
router.patch('/appointments/:id/cancel', authMiddleware, patientOnly, cancelAppointment);

// Get all doctors (protected, patient only)
router.get('/doctors', authMiddleware, patientOnly, getDoctorSchedule);

// Get a specific doctor's schedule (protected, patient only)
router.get('/doctors/:id/schedule', authMiddleware, patientOnly, getDoctorSchedule);

// Export the router for use in app.js
module.exports = router;
