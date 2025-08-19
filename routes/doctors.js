
// Doctor routes for profile management, appointments, and schedule CRUD
const express = require('express');
const {
    getMyAppointments,
    getAppointment,
    confirmAppointment,
    cancelAppointment,
    getSchedule,
    addScheduleDay,
    updateScheduleDay,
    deleteScheduleDay
} = require('../controllers/doctorsController');
const { authMiddleware, doctorOnly } = require('../middleware/auth');
const router = express.Router();

// Update doctor profile (protected, doctor only)
router.put('/profile', authMiddleware, doctorOnly, require('../controllers/doctorsController').updateProfile);


// Appointment management for doctors
router.get('/appointments', authMiddleware, doctorOnly, getMyAppointments);
router.get('/appointments/history', authMiddleware, doctorOnly, require('../controllers/doctorsController').getAppointmentHistory);
router.get('/appointments/:id', authMiddleware, doctorOnly, getAppointment);
router.patch('/appointments/:id/confirm', authMiddleware, doctorOnly, confirmAppointment);
router.patch('/appointments/:id/cancel', authMiddleware, doctorOnly, cancelAppointment);

// Schedule CRUD operations for doctors
router.get('/schedule', authMiddleware, doctorOnly, getSchedule);
router.post('/schedule', authMiddleware, doctorOnly, addScheduleDay);
router.put('/schedule', authMiddleware, doctorOnly, updateScheduleDay);
router.delete('/schedule', authMiddleware, doctorOnly, deleteScheduleDay);

// Export the router for use in app.js
module.exports = router;
