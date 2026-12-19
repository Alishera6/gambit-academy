const express = require('express');
const { showForm, submitForm } = require('../controllers/contactController');

const router = express.Router();

// Mounted at /contact in app.js
router.get('/', showForm);
router.post('/', submitForm);

module.exports = router;
