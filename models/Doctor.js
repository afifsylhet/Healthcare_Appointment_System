
// Doctor model for registered doctors
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');


// Define doctor schema
const doctorSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true // Doctor's full name
    },
    email: {
        type: String,
        required: true, // Doctor's email address
        unique: true,
        index: true
    },
    password: {
        type: String,
        required: true // Hashed password
    },
    profilePicture: {
        type: String,
        required: [true, 'Profile picture is required'], // Cloudinary image URL
        default: undefined
    },
    specialty: {
        type: String,
        required: true // Doctor's specialty
    },
    fee: {
        type: Number,
        required: true // Consultation fee
    },
    schedule: [{
        day: { type: String, enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], required: true }, // Day of the week
        slots: { type: [String], required: true } // Available time slots for appointments
    }],
    role: { type: String, default: 'doctor' }, // User role
}, { timestamps: true });


// Hash password before saving doctor
doctorSchema.pre('save', async function (next) {
    if (this.isModified('password')) {
        this.password = await bcrypt.hash(this.password, 10);
    }
    next();
});


// Export Doctor model
const Doctor = mongoose.model('Doctor', doctorSchema);
module.exports = Doctor;