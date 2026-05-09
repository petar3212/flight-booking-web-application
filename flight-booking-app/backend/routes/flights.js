const express = require('express');
const router = express.Router();
const { createFlight, getFlights } = require('../controllers/flightController');
const { auth } = require('../middleware/authMiddleware');
const { adminAuth } = require('../middleware/adminAuth'); // <-- destrukturirano

// Kreiranje novog leta → samo admin
router.post('/', auth, adminAuth, createFlight);

// Dohvati sve letove → svi korisnici
router.get('/', getFlights);

module.exports = router;