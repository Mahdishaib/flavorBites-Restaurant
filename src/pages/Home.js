import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="w-full h-screen bg-[url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=80')] bg-cover bg-center">
      <div className="w-full h-full bg-black/60 flex flex-col justify-center items-center text-center px-4">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
          Taste the <span className="text-primary">Difference</span>
        </h1>
        <p className="text-xl text-gray-200 mb-8 max-w-lg">Authentic flavors, fresh ingredients.</p>
        <Link to="/menu">
          <button className="bg-primary text-white px-8 py-3 rounded-full text-lg font-bold hover:bg-orange-700 transition duration-300 shadow-lg hover:scale-105">
            Order Now
          </button>
        </Link>
      </div>
    </div>
  );
};
export default Home;