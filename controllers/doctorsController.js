// Controller for doctor-related operations

// Update doctor profile
exports.updateProfile = async (req, res) => {
    // Allows a doctor to update their own profile information
    try {
        const updateData = req.body;
        const doctor = await Doctor.findByIdAndUpdate(req.user._id, updateData, { new: true });
        if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
        res.json({ success: true, doctor });
    } catch (error) {
        res.status(400).json({ message: 'Failed to update profile', error: error.message });
    }
};
const Doctor = require('../models/Doctor');
const Appointment = require('../models/Appointment');


// Get all appointments for the logged-in doctor (upcoming, past, cancelled, etc)
exports.getMyAppointments = async (req, res) => {
    // Fetches all appointments assigned to the logged-in doctor
    try {
        const doctorId = req.user._id;
        const appointments = await Appointment.find({ doctorId }).populate('patientId');
        res.json(appointments);
    } catch (error) {
        res.status(400).json({ message: 'Failed to fetch appointments', error: error.message });
    }
};

// Get appointment history for the logged-in doctor (sorted by date desc)
exports.getAppointmentHistory = async (req, res) => {
    // Returns all appointments for the doctor, sorted by date
    try {
        const doctorId = req.user._id;
        const appointments = await Appointment.find({ doctorId })
            .populate('patientId')
            .sort({ date: -1 });
        res.json(appointments);
    } catch (error) {
        res.status(400).json({ message: 'Failed to fetch appointment history', error: error.message });
    }
};

// Get a single appointment for the logged-in doctor
exports.getAppointment = async (req, res) => {
    // Fetches details of a specific appointment for the logged-in doctor
    try {
        const doctorId = req.user._id;
        const { id } = req.params;
        const appointment = await Appointment.findOne({ _id: id, doctorId }).populate('patientId');
        if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
        res.json(appointment);
    } catch (error) {
        res.status(400).json({ message: 'Failed to fetch appointment', error: error.message });
    }
};

// Confirm an appointment
exports.confirmAppointment = async (req, res) => {
    // Allows a doctor to confirm an appointment
    try {
        const doctorId = req.user._id;
        const { id } = req.params;
        const appointment = await Appointment.findOneAndUpdate(
            { _id: id, doctorId },
            { status: 'confirmed' },
            { new: true }
        );
        if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
        res.json({ success: true, appointment });
    } catch (error) {
        res.status(400).json({ message: 'Failed to confirm appointment', error: error.message });
    }
};

// Cancel an appointment
exports.cancelAppointment = async (req, res) => {
    // Allows a doctor to cancel an appointment
    try {
        const doctorId = req.user._id;
        const { id } = req.params;
        const appointment = await Appointment.findOneAndUpdate(
            { _id: id, doctorId },
            { status: 'cancelled' },
            { new: true }
        );
        if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
        res.json({ success: true, appointment });
    } catch (error) {
        res.status(400).json({ message: 'Failed to cancel appointment', error: error.message });
    }
};

// CRUD operations for doctor's schedule
exports.getSchedule = async (req, res) => {
    // Retrieves the schedule of the logged-in doctor
    try {
        const doctorId = req.user._id;
        const doctor = await Doctor.findById(doctorId);
        if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
        res.json(doctor.schedule);
    } catch (error) {
        res.status(400).json({ message: 'Failed to fetch schedule', error: error.message });
    }
};

exports.addScheduleDay = async (req, res) => {
    // Adds a new day and slots to the doctor's schedule
    try {
        const doctorId = req.user._id;
        const { day, slots } = req.body;
        const doctor = await Doctor.findById(doctorId);
        if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
        doctor.schedule.push({ day, slots });
        await doctor.save();
        res.json({ success: true, schedule: doctor.schedule });
    } catch (error) {
        res.status(400).json({ message: 'Failed to add schedule day', error: error.message });
    }
};

exports.updateScheduleDay = async (req, res) => {
    // Updates slots for a specific day in the doctor's schedule
    try {
        const doctorId = req.user._id;
        const { day, slots } = req.body;
        const doctor = await Doctor.findById(doctorId);
        if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
        const scheduleDay = doctor.schedule.find(s => s.day === day);
        if (!scheduleDay) return res.status(404).json({ message: 'Schedule day not found' });
        scheduleDay.slots = slots;
        await doctor.save();
        res.json({ success: true, schedule: doctor.schedule });
    } catch (error) {
        res.status(400).json({ message: 'Failed to update schedule day', error: error.message });
    }
};

exports.deleteScheduleDay = async (req, res) => {
    // Deletes a specific day from the doctor's schedule
    try {
        const doctorId = req.user._id;
        const { day } = req.body;
        const doctor = await Doctor.findById(doctorId);
        if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
        doctor.schedule = doctor.schedule.filter(s => s.day !== day);
        await doctor.save();
        res.json({ success: true, schedule: doctor.schedule });
    } catch (error) {
        res.status(400).json({ message: 'Failed to delete schedule day', error: error.message });
    }
};
