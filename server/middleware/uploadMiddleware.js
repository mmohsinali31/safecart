const upload = require('../config/multer');

// expects the frontend to send the image under the field name "label"
const uploadLabelImage = upload.single('label');

module.exports = uploadLabelImage;