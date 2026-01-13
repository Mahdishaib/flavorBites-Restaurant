import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Menu from './pages/Menu';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';
import Cart from './pages/Cart';

function App() {
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]); 

  useEffect(() => {
    const storedUser = localStorage.getItem('username');
    if (storedUser) setUser(storedUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('username');
    setUser(null);
  };

  const addToCart = (product) => {
    setCart([...cart, product]);
    alert(`${product.name} added to cart!`);
  };

  // --- NEW: Function to clear cart after checkout ---
  const clearCart = () => {
    setCart([]);
  };

  return (
    <Router>
      <Navbar user={user} handleLogout={handleLogout} cartCount={cart.length} />
      
      <div className="min-h-screen flex flex-col">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu addToCart={addToCart} />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/register" element={<Register />} />
          
          {/* --- PASS clearCart FUNCTION HERE --- */}
          <Route path="/cart" element={<Cart cart={cart} clearCart={clearCart} />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}
export default App;