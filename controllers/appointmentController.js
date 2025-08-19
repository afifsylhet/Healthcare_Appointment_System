
// Controller for appointment-related operations
const Appointment = require('../models/Appointment');
const User = require('../models/User');
const Doctor = require('../models/Doctor');

// Create a new appointment
exports.createAppointment = async (req, res) => {
    try {
        const { patientId, doctorId, date, slot, notes } = req.body;

        // Validate patientId
        // Ensure the patient exists in the database
        const patient = await User.findById(patientId);
        if (!patient) {
            return res.status(400).json({ message: 'Invalid patientId: user does not exist.' });
        }

        // Validate doctorId
        // Ensure the doctor exists in the database
        const doctor = await Doctor.findById(doctorId);
        if (!doctor) {
            return res.status(400).json({ message: 'Invalid doctorId: doctor does not exist.' });
        }

        // Check if requested slot exists in doctor's schedule for the given day
        // Validate that the requested slot is available in the doctor's schedule for the given day
        const appointmentDate = new Date(date);
        const dayOfWeek = appointmentDate.toLocaleString('en-US', { weekday: 'long' });
        const scheduleForDay = doctor.schedule.find(s => s.day === dayOfWeek);
        if (!scheduleForDay || !scheduleForDay.slots.includes(slot)) {
            return res.status(400).json({ message: `Slot '${slot}' does not exist for doctor on ${dayOfWeek}.` });
        }

        // Prevent double booking: check if slot is already booked for this doctor and date
        // Prevent double booking by checking if the slot is already booked for this doctor and date
        const existing = await Appointment.findOne({ doctorId, date, slot, status: { $ne: 'cancelled' } });
        if (existing) {
            return res.status(409).json({ message: 'This slot is already booked for the selected doctor and date.' });
        }

        const appointment = new Appointment({
            patientId,
            doctorId,
            date,
            slot,
            notes
        });
        await appointment.save();
        res.status(201).json({
            success: true,
            appointment: appointment
        });
    } catch (error) {
        res.status(400).json({ message: 'Failed to create appointment', error: error.message });
    }
};

// Get all appointments (admin or for dashboard)
exports.getAppointments = async (req, res) => {
    // Fetches all appointments in the system
    try {
        const appointments = await Appointment.find().populate('patientId doctorId');
        res.json(appointments);
    } catch (error) {
        res.status(400).json({ message: 'Failed to fetch appointments', error: error.message });
    }
};


// Update appointment status (e.g., confirmed, cancelled)
exports.updateStatus = async (req, res) => {
    // Updates the status of an appointment by ID
    try {
        const { id } = req.params;
        const { status } = req.body;
        const appointment = await Appointment.findByIdAndUpdate(id, { status }, { new: true });
        if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
        res.json(appointment);
    } catch (error) {
        res.status(400).json({ message: 'Failed to update status', error: error.message });
    }
};

// Cancel appointment (by patient or doctor)
exports.cancelAppointment = async (req, res) => {
    // Cancels an appointment and updates its status
    try {
        const { id } = req.params;
        const appointment = await Appointment.findById(id);
        if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
        if (appointment.status === 'cancelled') {
            return res.status(400).json({ message: 'Appointment is already cancelled.' });
        }
        appointment.status = 'cancelled';
        await appointment.save();
        res.json({ success: true, message: 'Appointment cancelled successfully.', appointment });
    } catch (error) {
        res.status(400).json({ message: 'Failed to cancel appointment', error: error.message });
    }
};
