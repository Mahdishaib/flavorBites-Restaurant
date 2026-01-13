import React from 'react';
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  return (
    <div className="w-full bg-gray-900 text-gray-300 py-8 px-4 mt-auto">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0 text-center md:text-left">
          <h2 className="text-2xl font-bold text-white">FlavorBites</h2>
          <p className="text-sm mt-2">© 2024 FlavorBites. All rights reserved.</p>
        </div>
        <div className="flex gap-6 text-2xl">
          <FaFacebook className="hover:text-primary cursor-pointer" />
          <FaInstagram className="hover:text-primary cursor-pointer" />
          <FaTwitter className="hover:text-primary cursor-pointer" />
        </div>
      </div>
    </div>
  );
};
export default Footer;