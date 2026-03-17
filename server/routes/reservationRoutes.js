const express = require('express');
const { createReservation, getReservations } = require('../controllers/reservationController');
const { protect, admin } = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/', createReservation);
router.get('/', protect, admin, getReservations);

module.exports = router;
