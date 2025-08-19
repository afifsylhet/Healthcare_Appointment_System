
// User model for patients and admins
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');


// Define user schema
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true // User's full name
    },
    email: {
        type: String,
        required: true, // User's email address
        unique: true,
        index: true
    },
    password: {
        type: String,
        required: true // Hashed password
    },
    role: {
        type: String,
        enum: ['patient', 'admin'], // User role
        default: 'patient'
    },
    profilePicture: {
        type: String,
        required: [true, 'Profile picture is required'], // Cloudinary image URL
        default: undefined
    },
}, { timestamps: true });


// Hash password before saving user
userSchema.pre('save', async function (next) {
    if (this.isModified('password')) {
        this.password = await bcrypt.hash(this.password, 10);
    }
    next();
});


// Export User model
const User = mongoose.model('User', userSchema);
module.exports = User;