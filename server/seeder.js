const mongoose = require('mongoose');
const dotenv = require('dotenv');
const FoodItem = require('./models/FoodItem');
const Table = require('./models/Table');

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected for Seeding...');
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
};

const FOOD_ITEMS = [
  { name: 'Margherita Pizza', category: 'Pizza', price: 249, rating: 4.5, time: '25 min', tag: 'Bestseller', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=500&q=80' },
  { name: 'Pepperoni Pizza', category: 'Pizza', price: 319, rating: 4.7, time: '30 min', tag: 'Spicy', image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=500&q=80' },
  { name: 'Classic Beef Burger', category: 'Burger', price: 199, rating: 4.6, time: '20 min', tag: 'Bestseller', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80' },
  { name: 'Butter Chicken', category: 'North Indian', price: 299, rating: 4.8, time: '35 min', tag: 'Bestseller', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=500&q=80' },
  { name: 'Chocolate Lava Cake', category: 'Desserts', price: 149, rating: 4.8, time: '15 min', tag: 'Must Try', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=500&q=80' }
];

const TABLES = [
  { name: 'Intimate Window Seat', category: 'Candle Light', capacity: '2 People', price: 'Free', rating: 4.8, tag: 'Romantic', image: 'https://images.unsplash.com/photo-1549488344-c2763ff44a30?auto=format&fit=crop&w=500&q=80' },
  { name: 'Round Center Table', category: 'Family Table', capacity: '4-6 People', price: 'Free', rating: 4.7, tag: 'Spacious', image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=500&q=80' },
  { name: 'Skyview Terrace', category: 'Rooftop Lounge', capacity: '2-4 People', price: '₹1000 / hr', rating: 4.9, tag: 'Premium', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=500&q=80' }
];

const seedData = async () => {
  await connectDB();
  try {
    await FoodItem.deleteMany();
    await Table.deleteMany();

    await FoodItem.insertMany(FOOD_ITEMS);
    await Table.insertMany(TABLES);

    console.log('Data Seeded Successfully!');
    process.exit();
  } catch (error) {
    console.error('Error Seeding Data:', error.message);
    process.exit(1);
  }
};

seedData();
