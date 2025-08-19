const transporter = require('../config/email');

exports.sendAppointmentEmail = async ({ email, subject, message }) => {
    try {
        await transporter.sendMail({
            from: `"Healthcare Appointment System" <${process.env.EMAIL_USER}>`,
            to: email,
            subject,
            text: message,
        });
        console.log('Email sent to', email);
    } catch (error) {
        console.error('Email sending failed:', error);
    }
};