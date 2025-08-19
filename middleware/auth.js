const passport = require('passport');

const checkRole = (roles) => (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
        return res.status(403).json({ message: 'Access denied' });
    }
    next();
};

exports.authMiddleware = passport.authenticate('jwt', { session: false });


exports.patientOnly = checkRole(['patient']);
exports.doctorOnly = checkRole(['doctor']);
exports.adminOnly = checkRole(['admin']);