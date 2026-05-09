const express = require('express');
const router = express.Router();

const { auth } = require('../middleware/authMiddleware');
const { 
  createReservation, 
  getReservations, 
  deleteReservation 
} = require('../controllers/reservationController');

// GET moje rezervacije
router.get('/', auth, getReservations);

// POST nova rezervacija
router.post('/', auth, createReservation);

// DELETE rezervacija
router.delete('/:id', auth, deleteReservation);

module.exports = router;