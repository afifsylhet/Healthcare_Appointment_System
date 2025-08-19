// Patient Controller: Handles all patient-related operations (profile, appointments, doctors)
const User = require('../models/User'); // User model
const Doctor = require('../models/Doctor'); // Doctor model
const Appointment = require('../models/Appointment'); // Appointment model

// Get the profile of the logged-in patient
exports.getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.json(user);
    } catch (error) {
        res.status(400).json({ message: 'Failed to fetch profile', error: error.message });
    }
};

// Update the profile of the logged-in patient
exports.updateProfile = async (req, res) => {
    try {
        const updateData = req.body;
        const user = await User.findByIdAndUpdate(req.user._id, updateData, { new: true });
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.json(user);
    } catch (error) {
        res.status(400).json({ message: 'Failed to update profile', error: error.message });
    }
};


// Get all appointments for the logged-in patient (upcoming, past, cancelled, etc)
exports.getAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find({ patientId: req.user._id }).populate('doctorId');
        res.json(appointments);
    } catch (error) {
        res.status(400).json({ message: 'Failed to fetch appointments', error: error.message });
    }
};

// Get appointment history for the logged-in patient (sorted by date desc)
exports.getAppointmentHistory = async (req, res) => {
    try {
        const appointments = await Appointment.find({ patientId: req.user._id })
            .populate('doctorId')
            .sort({ date: -1 });
        res.json(appointments);
    } catch (error) {
        res.status(400).json({ message: 'Failed to fetch appointment history', error: error.message });
    }
};

// Book a new appointment for the logged-in patient
exports.bookAppointment = async (req, res) => {
    try {
        const { doctorId, date, slot, notes } = req.body;
        const doctor = await Doctor.findById(doctorId);
        if (!doctor) return res.status(400).json({ message: 'Doctor not found' });
        const appointmentDate = new Date(date);
        const dayOfWeek = appointmentDate.toLocaleString('en-US', { weekday: 'long' });
        const scheduleForDay = doctor.schedule.find(s => s.day === dayOfWeek);
        if (!scheduleForDay || !scheduleForDay.slots.includes(slot)) {
            return res.status(400).json({ message: `Slot '${slot}' does not exist for doctor on ${dayOfWeek}.` });
        }
        const existing = await Appointment.findOne({ doctorId, date, slot, status: { $ne: 'cancelled' } });
        if (existing) {
            return res.status(409).json({ message: 'This slot is already booked for the selected doctor and date.' });
        }
        const appointment = new Appointment({
            patientId: req.user._id,
            doctorId,
            date,
            slot,
            notes
        });
        await appointment.save();
        res.status(201).json({ success: true, appointment });
    } catch (error) {
        res.status(400).json({ message: 'Failed to book appointment', error: error.message });
    }
};

exports.updateAppointment = async (req, res) => {
    try {
        const updateData = req.body;
        const appointment = await Appointment.findOneAndUpdate(
            { _id: req.params.id, patientId: req.user._id },
            updateData,
            { new: true }
        );
        if (!appointment) return res.status(404).json({ message: 'Appointment not found or not yours.' });
        res.json({ success: true, appointment });
    } catch (error) {
        res.status(400).json({ message: 'Failed to update appointment', error: error.message });
    }
};

exports.cancelAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.findOneAndUpdate(
            { _id: req.params.id, patientId: req.user._id },
            { status: 'cancelled' },
            { new: true }
        );
        if (!appointment) return res.status(404).json({ message: 'Appointment not found or not yours.' });
        res.json({ success: true, appointment });
    } catch (error) {
        res.status(400).json({ message: 'Failed to cancel appointment', error: error.message });
    }
};

exports.getDoctors = async (req, res) => {
    try {
        const doctors = await Doctor.find();
        res.json(doctors);
    } catch (error) {
        res.status(400).json({ message: 'Failed to fetch doctors', error: error.message });
    }
};

exports.getDoctorSchedule = async (req, res) => {
    try {
        const doctor = await Doctor.findById(req.params.id);
        if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
        res.json(doctor.schedule);
    } catch (error) {
        res.status(400).json({ message: 'Failed to fetch schedule', error: error.message });
    }
};
