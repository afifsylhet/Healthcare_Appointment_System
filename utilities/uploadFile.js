const multer = require('multer');
const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');

cloudinary.config({ url: process.env.CLOUDINARY_URL });

const storage = new CloudinaryStorage({
    cloudinary,
    params: {
        folder: 'Healthcare-Appointment-System',
        allowed_formats: ['jpg', 'png', 'pdf'],
    },
});

const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
});

module.exports = upload;