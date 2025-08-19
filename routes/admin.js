
// Admin routes for managing users, doctors, appointments, and medical records
const express = require('express');
const { authMiddleware, adminOnly } = require('../middleware/auth');
const {
    getAllUsers,
    getUserById,
    updateUserProfile,
    deleteUser,
    getAllDoctors,
    getDoctorById,
    updateDoctorProfile,
    deleteDoctor,
    getAllAppointments,
    getAppointmentById,
    deleteAppointment,
    getAllMedicalRecords,
    getMedicalRecordById,
    deleteMedicalRecord,
    getPatientAppointmentHistory,
    getDoctorAppointmentHistory,
    getAllAppointmentHistory
} = require('../controllers/adminController');

const router = express.Router();

// User management endpoints (admin only)
router.get('/users', authMiddleware, adminOnly, getAllUsers); // Get all users
router.get('/users/:id', authMiddleware, adminOnly, getUserById); // Get user by ID
router.put('/users/:id', authMiddleware, adminOnly, updateUserProfile); // Update user profile
router.delete('/users/:id', authMiddleware, adminOnly, deleteUser); // Delete user

// Doctor management endpoints (admin only)
router.get('/doctors', authMiddleware, adminOnly, getAllDoctors); // Get all doctors
router.get('/doctors/:id', authMiddleware, adminOnly, getDoctorById); // Get doctor by ID
router.put('/doctors/:id', authMiddleware, adminOnly, updateDoctorProfile); // Update doctor profile
router.delete('/doctors/:id', authMiddleware, adminOnly, deleteDoctor); // Delete doctor


// Appointment management endpoints (admin only)
router.get('/appointments', authMiddleware, adminOnly, getAllAppointments); // Get all appointments
router.get('/appointments/:id', authMiddleware, adminOnly, getAppointmentById); // Get appointment by ID
router.delete('/appointments/:id', authMiddleware, adminOnly, deleteAppointment); // Delete appointment

// Appointment history endpoints (admin only)
router.get('/appointments/history/all', authMiddleware, adminOnly, getAllAppointmentHistory); // Get all appointment history
router.get('/appointments/history/patient/:id', authMiddleware, adminOnly, getPatientAppointmentHistory); // Get appointment history for a specific patient
router.get('/appointments/history/doctor/:id', authMiddleware, adminOnly, getDoctorAppointmentHistory); // Get appointment history for a specific doctor

// // Medical record management endpoints (admin only)
// router.get('/medical-records', authMiddleware, adminOnly, getAllMedicalRecords); // Get all medical records
// router.get('/medical-records/:id', authMiddleware, adminOnly, getMedicalRecordById); // Get medical record by ID
// router.delete('/medical-records/:id', authMiddleware, adminOnly, deleteMedicalRecord); // Delete medical record

// Export the router for use in app.js
module.exports = router;
