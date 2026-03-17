const Reservation = require('../models/Reservation');

// @desc    Create a new reservation
// @route   POST /api/reserve
// @access  Public
const createReservation = async (req, res) => {
  const { table, guestName, phone, email, date, time, guests, requests } = req.body;

  try {
    const reservation = new Reservation({
      table,
      guestName,
      phone,
      email,
      date,
      time,
      guests,
      requests
    });

    const createdReservation = await reservation.save();
    res.status(201).json(createdReservation);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get all reservations
// @route   GET /api/reserve
// @access  Private/Admin
const getReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find({}).populate('table', 'name category');
    res.json(reservations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createReservation,
  getReservations,
};
