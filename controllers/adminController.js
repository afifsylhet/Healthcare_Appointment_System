// Get appointment history for a specific patient
const getPatientAppointmentHistory = async (req, res) => {
    try {
        const appointments = await Appointment.find({ patientId: req.params.id })
            .populate('doctorId')
            .sort({ date: -1 });
        res.json(appointments);
    } catch (error) {
        res.status(400).json({ message: 'Failed to fetch patient appointment history', error: error.message });
    }
};

// Get appointment history for a specific doctor
const getDoctorAppointmentHistory = async (req, res) => {
    try {
        const appointments = await Appointment.find({ doctorId: req.params.id })
            .populate('patientId')
            .sort({ date: -1 });
        res.json(appointments);
    } catch (error) {
        res.status(400).json({ message: 'Failed to fetch doctor appointment history', error: error.message });
    }
};

// Get all appointment history (all appointments, sorted by date)
const getAllAppointmentHistory = async (req, res) => {
    try {
        const appointments = await Appointment.find()
            .populate('patientId doctorId')
            .sort({ date: -1 });
        res.json(appointments);
    } catch (error) {
        res.status(400).json({ message: 'Failed to fetch all appointment history', error: error.message });
    }
};
// Admin Controller: Handles all admin-related operations for users, doctors, appointments, and medical records

const User = require('../models/User');
const Doctor = require('../models/Doctor');
const Appointment = require('../models/Appointment');
const MedicalRecord = require('../models/MedicalRecord');

// Get all users (patients and admins)
const getAllUsers = async (req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (error) {
        res.status(400).json({ message: 'Failed to fetch users', error: error.message });
    }
};

// Get all doctors
const getAllDoctors = async (req, res) => {
    try {
        const doctors = await Doctor.find();
        res.json(doctors);
    } catch (error) {
        res.status(400).json({ message: 'Failed to fetch doctors', error: error.message });
    }
};



module.exports = {
    updateProfile: exports.updateProfile,
    updateUserProfile: exports.updateUserProfile,
    getUserById: exports.getUserById,
    deleteUser: exports.deleteUser,
    updateDoctorProfile: exports.updateDoctorProfile,
    getDoctorById: exports.getDoctorById,
    deleteDoctor: exports.deleteDoctor,
    getAllAppointments: exports.getAllAppointments,
    getAppointmentById: exports.getAppointmentById,
    deleteAppointment: exports.deleteAppointment,
    getAllMedicalRecords: exports.getAllMedicalRecords,
    getMedicalRecordById: exports.getMedicalRecordById,
    deleteMedicalRecord: exports.deleteMedicalRecord
};

// Update admin's own profile
const updateProfile = async (req, res) => {
    try {
        const updateData = req.body;
        const user = await User.findByIdAndUpdate(req.user._id, updateData, { new: true });
        if (!user) return res.status(404).json({ message: 'Admin not found' });
        res.json({ success: true, user });
    } catch (error) {
        res.status(400).json({ message: 'Failed to update profile', error: error.message });
    }
};

// Update any user's profile by admin
const updateUserProfile = async (req, res) => {
    try {
        const updateData = req.body;
        const user = await User.findByIdAndUpdate(req.params.id, updateData, { new: true });
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.json({ success: true, user });
    } catch (error) {
        res.status(400).json({ message: 'Failed to update user profile', error: error.message });
    }
};
// Get a user by ID
const getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.json(user);
    } catch (error) {
        res.status(400).json({ message: 'Failed to fetch user', error: error.message });
    }
};
// Delete a user by ID
const deleteUser = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.json({ success: true, message: 'User deleted', user });
    } catch (error) {
        res.status(400).json({ message: 'Failed to delete user', error: error.message });
    }
};

// Update any doctor's profile by admin
const updateDoctorProfile = async (req, res) => {
    try {
        const updateData = req.body;
        const doctor = await Doctor.findByIdAndUpdate(req.params.id, updateData, { new: true });
        if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
        res.json({ success: true, doctor });
    } catch (error) {
        res.status(400).json({ message: 'Failed to update doctor profile', error: error.message });
    }
};
// Get a doctor by ID
const getDoctorById = async (req, res) => {
    try {
        const doctor = await Doctor.findById(req.params.id);
        if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
        res.json(doctor);
    } catch (error) {
        res.status(400).json({ message: 'Failed to fetch doctor', error: error.message });
    }
};
// Delete a doctor by ID
const deleteDoctor = async (req, res) => {
    try {
        const doctor = await Doctor.findByIdAndDelete(req.params.id);
        if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
        res.json({ success: true, message: 'Doctor deleted', doctor });
    } catch (error) {
        res.status(400).json({ message: 'Failed to delete doctor', error: error.message });
    }
};

// Get all appointments
const getAllAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find().populate('patientId doctorId');
        res.json(appointments);
    } catch (error) {
        res.status(400).json({ message: 'Failed to fetch appointments', error: error.message });
    }
};
// Get an appointment by ID
const getAppointmentById = async (req, res) => {
    try {
        const appointment = await Appointment.findById(req.params.id).populate('patientId doctorId');
        if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
        res.json(appointment);
    } catch (error) {
        res.status(400).json({ message: 'Failed to fetch appointment', error: error.message });
    }
};
// Delete an appointment by ID
const deleteAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.findByIdAndDelete(req.params.id);
        if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
        res.json({ success: true, message: 'Appointment deleted', appointment });
    } catch (error) {
        res.status(400).json({ message: 'Failed to delete appointment', error: error.message });
    }
};

// Get all medical records
const getAllMedicalRecords = async (req, res) => {
    try {
        const records = await MedicalRecord.find().populate('patientId doctorId');
        res.json(records);
    } catch (error) {
        res.status(400).json({ message: 'Failed to fetch medical records', error: error.message });
    }
};
// Get a medical record by ID
const getMedicalRecordById = async (req, res) => {
    try {
        const record = await MedicalRecord.findById(req.params.id).populate('patientId doctorId');
        if (!record) return res.status(404).json({ message: 'Medical record not found' });
        res.json(record);
    } catch (error) {
        res.status(400).json({ message: 'Failed to fetch medical record', error: error.message });
    }
};
// Delete a medical record by ID
const deleteMedicalRecord = async (req, res) => {
    try {
        const record = await MedicalRecord.findByIdAndDelete(req.params.id);
        if (!record) return res.status(404).json({ message: 'Medical record not found' });
        res.json({ success: true, message: 'Medical record deleted', record });
    } catch (error) {
        res.status(400).json({ message: 'Failed to delete medical record', error: error.message });
    }
};

// Export all admin controller functions
module.exports = {
    updateProfile,
    updateUserProfile,
    getUserById,
    deleteUser,
    updateDoctorProfile,
    getDoctorById,
    deleteDoctor,
    getAllUsers,
    getAllDoctors,
    getAllAppointments,
    getAppointmentById,
    deleteAppointment,
    getAllMedicalRecords,
    getMedicalRecordById,
    deleteMedicalRecord,
    getPatientAppointmentHistory,
    getDoctorAppointmentHistory,
    getAllAppointmentHistory
};
