import React from 'react';

const About = () => {
  return (
    <div className="w-full min-h-screen pt-28 px-4 bg-white">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <img src="https://images.unsplash.com/photo-1556910103-1c02745a30bf?w=800&q=80" alt="Chef" className="rounded-lg shadow-2xl" />
        <div>
          <h2 className="text-4xl font-bold mb-6 text-gray-800">Our Story</h2>
          <p className="text-gray-600 text-lg mb-4">FlavorBites began in 2015 with a simple mission: to bring people together through the power of good food.</p>
        </div>
      </div>
    </div>
  );
};
export default About;