import React from 'react';

const Contact = () => {
  return (
    <div className="w-full min-h-screen pt-24 pb-10 px-4 bg-gray-900 text-white flex items-center">
      <div className="max-w-4xl mx-auto w-full">
        <h2 className="text-4xl font-bold text-center mb-10">Contact Us</h2>
        <form className="bg-gray-800 p-8 rounded-2xl shadow-2xl">
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <input className="p-3 rounded bg-gray-700 text-white w-full" type="text" placeholder="Name" />
            <input className="p-3 rounded bg-gray-700 text-white w-full" type="email" placeholder="Email" />
          </div>
          <textarea className="p-3 rounded bg-gray-700 text-white w-full mb-6" rows="5" placeholder="Message"></textarea>
          <button className="w-full bg-primary py-4 rounded-xl font-bold hover:bg-orange-700 transition">Send Message</button>
        </form>
      </div>
    </div>
  );
};
export default Contact;