
// Appointment model for booking doctor-patient appointments
const mongoose = require('mongoose');

// Define appointment schema
const appointmentSchema = new mongoose.Schema({
    patientId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', // Reference to patient
        required: true,
        index: true
    },
    doctorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Doctor', // Reference to doctor
        required: true,
        index: true
    },
    date: {
        type: Date,
        required: true // Appointment date
    },
    slot: {
        type: String,
        required: true // Time slot for appointment
    }, // e.g., "10:00 AM-10:30 AM"
    status: {
        type: String,
        enum: ['pending', 'confirmed', 'completed', 'cancelled'], // Appointment status
        default: 'pending'
    },
    notes: {
        type: String // Optional notes for appointment
    },
}, { timestamps: true });

// Export Appointment model
const Appointment = mongoose.model('Appointment', appointmentSchema);
module.exports = Appointment;