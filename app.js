
const express = require('express');
const app = express();
const cors = require('cors');
const connectDB = require('./config/db');

const passport = require('passport');
require('./config/passport')(passport);


const authRouter = require('./routes/auth');
const appointmentRouter = require('./routes/appointments');
const doctorRouter = require('./routes/doctors');
const patientRouter = require('./routes/Patients');
const adminRouter = require('./routes/admin');
const adminSelfRouter = require('./routes/adminSelf');



connectDB();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(passport.initialize());



app.use('/api/auth', authRouter);
app.use('/api/appointments', appointmentRouter);
app.use('/api/doctors', doctorRouter);
app.use('/api/patients', patientRouter);
app.use('/api/admin', adminRouter);
app.use('/api/admin-self', adminSelfRouter);

app.get('/', (req, res) => {
    res.send('Hello, Developer! Welcome to the Healthcare Appointment System API.');
});

// Not found route handler
app.use((req, res) => {
    res.status(404).send('Not Found');
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send(err.message || 'Something broke!');
});

module.exports = app;

