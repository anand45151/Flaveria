const mongoose = require('mongoose');

const tableSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  capacity: { type: String, required: true },
  price: { type: String, required: true },
  rating: { type: Number, default: 0 },
  tag: { type: String },
  image: { type: String },
  status: { type: String, enum: ['available', 'occupied', 'maintenance'], default: 'available' }
}, { timestamps: true });

module.exports = mongoose.model('Table', tableSchema);
