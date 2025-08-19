
// MedicalRecord model for storing patient medical files
const mongoose = require('mongoose');

// Define medical record schema
const medicalRecordSchema = new mongoose.Schema({
    patientId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', // Reference to patient
        required: true,
        index: true
    },
    doctorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Doctor', // Reference to doctor
        index: true
    },
    fileUrl: {
        type: String,
        required: true // Cloudinary file URL
    },
    description: {
        type: String // Optional description of the file
    },
    uploadDate: {
        type: Date,
        default: Date.now // Date of upload
    },
}, { timestamps: true });

// Export MedicalRecord model
const MedicalRecord = mongoose.model('MedicalRecord', medicalRecordSchema);
module.exports = MedicalRecord;