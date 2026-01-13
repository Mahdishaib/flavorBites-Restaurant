import React from 'react';
import { FaTruck, FaGlassCheers, FaLeaf } from 'react-icons/fa';

const Services = () => {
  const services = [
    { icon: <FaTruck />, title: "Fast Delivery", desc: "Hot food delivered in 30 mins." },
    { icon: <FaGlassCheers />, title: "Catering", desc: "Perfect menus for events." },
    { icon: <FaLeaf />, title: "Fresh Food", desc: "100% organic ingredients." },
  ];
  return (
    <div className="w-full min-h-screen pt-28 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-16 text-gray-800">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-10">
          {services.map((s, index) => (
            <div key={index} className="bg-white p-10 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group">
              <div className="text-5xl text-primary mb-6 flex justify-center">{s.icon}</div>
              <h3 className="text-2xl font-bold mb-3">{s.title}</h3>
              <p className="text-gray-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default Services;