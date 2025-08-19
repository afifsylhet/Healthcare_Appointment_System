
// Controller for authentication and registration
const User = require('../models/User');
const Doctor = require('../models/Doctor');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


// Register a new user (patient, doctor, or admin)
exports.register = async (req, res) => {
    const { name, email, password, role, specialty, fee } = req.body;
    let profilePicture = req.body.profilePicture;
    if (req.file && req.file.path) {
        profilePicture = req.file.path;
    }

    try {
        let user;
        if (role === 'doctor') {
            // Doctor registration requires specialty, fee, and schedule
            if (!specialty || !fee || !req.body.schedule) {
                return res.status(400).json({ message: 'Specialty, fee, and schedule are required for doctor registration.' });
            }
            let schedule;
            try {
                schedule = typeof req.body.schedule === 'string' ? JSON.parse(req.body.schedule) : req.body.schedule;
            } catch (e) {
                return res.status(400).json({ message: 'Schedule must be a valid JSON array.' });
            }
            user = new Doctor({ name, email, password, role, profilePicture, specialty, fee, schedule });
        } else if (role === 'admin') {
            // Admin registration
            user = new User({ name, email, password, role: 'admin', profilePicture });
        } else {
            // Patient registration
            user = new User({ name, email, password, role: 'patient', profilePicture });
        }
        await user.save();
        const token = jwt.sign({
            id: user._id,
            role: user.role
        }, process.env.JWT_SECRET, { expiresIn: '1d' });

        res.status(201).json({ user: { id: user._id, name: user.name, role: user.role }, token });
    } catch (error) {
        res.status(400).json({
            message: 'Registration failed',
            error: error.message
        });
    }
};

// Login for user (patient, doctor, or admin)
exports.login = async (req, res) => {
    const { email, password } = req.body;
    try {
        let user = await User.findOne({ email });
        if (!user) user = await Doctor.findOne({ email });
        if (!user) return res.status(400).json({ message: 'Invalid credentials' });
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });
        const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
        res.json({ user: { id: user._id, name: user.name, role: user.role }, token });
    } catch (error) {
        res.status(400).json({ message: 'Login failed', error: error.message });
    }
};
