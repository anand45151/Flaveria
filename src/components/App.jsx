import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './Header/Header';
import Hero from './Hero/Hero';
import Menu from './Menu/Menu';
import About from './About/About';
import Gallery from './Gallery/Gallery';
import Reservation from './Reservation/Reservation';
import Contact from './Contact/Contact';
import Footer from './Footer/Footer';
import Login from './Auth/Login';
import Register from './Auth/Register';
import AllFood from './AllFood/AllFood';
import AllTables from './AllTables/AllTables';
import CustomizeFood from './Cart/CustomizeFood';

import { CartProvider } from '../context/CartContext';
import { AuthProvider } from '../context/AuthContext';
import CartBar from './Cart/CartBar';
import Profile from './Profile/Profile';

/* Landing page — all sections stacked */
const LandingPage = () => (
  <>
    <Header />
    <div id="home" style={{ paddingTop: '68px' }}><Hero /></div>
    <div id="menu"><Menu /></div>

    <div id="gallery"><Gallery /></div>
    <div id="reserve"><Reservation /></div>
    <div id="contact"><Contact /></div>
    <Footer />
  </>
);

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/all-food" element={<AllFood />} />
          <Route path="/all-tables" element={<AllTables />} />
          <Route path="/customize" element={<CustomizeFood />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
        <CartBar />
      </Router>
    </CartProvider>
  </AuthProvider>
  );
}

export default App;
