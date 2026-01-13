import React, { useState, useEffect } from 'react';
import FoodCard from '../components/FoodCard';

// Accept addToCart prop
const Menu = ({ addToCart }) => {
  const [menuItems, setMenuItems] = useState([]);
  const [category, setCategory] = useState('All');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/products');
        const data = await res.json();
        setMenuItems(data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchProducts();
  }, []);

  const filteredItems = category === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === category);

  const categories = ['All', 'Burgers', 'Pizza', 'Salads', 'Starters', 'Desserts'];

  return (
    <div className="w-full min-h-screen pt-28 pb-10 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-10 text-gray-800">Our Menu</h2>
        
        {/* Category Buttons (Keep existing code here) */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          {categories.map((cat, index) => (
            <button key={index} onClick={() => setCategory(cat)}
              className={`px-6 py-2 rounded-full font-semibold transition-all shadow-sm ${category === cat ? 'bg-primary text-white' : 'bg-white text-gray-700'}`}>
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            // PASS THE FUNCTION HERE
            <FoodCard key={item._id} item={item} addToCart={addToCart} />
          ))}
        </div>
      </div>
    </div>
  );
};
export default Menu;