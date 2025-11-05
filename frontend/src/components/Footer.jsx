import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaWhatsapp } from 'react-icons/fa';
import { FiSend } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-white text-gray-800 shadow-md rounded-t-2xl mt-12">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {/* Download Section */}
        <div>
          <h2 className="text-lg font-bold mb-4">Download Ghioon App</h2>
          <div className="space-y-2">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
              alt="Google Play"
              className="w-32"
            />
            <img
              src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
              alt="App Store"
              className="w-32"
            />
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-lg font-bold mb-4">Quick Links</h2>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-blue-800">Home</Link></li>
            <li><Link to="/terms" className="hover:text-blue-800">Terms and Conditions</Link></li>
            <li><Link to="/privacy" className="hover:text-blue-800">Privacy Policy</Link></li>
            <li><Link to="/faqs" className="hover:text-blue-800">FAQs</Link></li>
          </ul>
        </div>

        {/* Contact Us */}
        <div>
          <h2 className="text-lg font-bold mb-4">Contact Us</h2>
          <p>Jemo Michael, Addis Ababa<br />
          Ethiopia<br />
          Email: <a href="mailto:ghioon.customers@gmail.com" className="text-blue-800">ghioon.customers@gmail.com</a><br />
          Phone: +123 456 7890</p>
        </div>

        {/* Follow Us */}
        <div>
          <h2 className="text-lg font-bold mb-4">Follow Us</h2>
          <div className="flex space-x-4 text-2xl">
            <a href="#" className="hover:text-blue-800"><FiSend /></a>
            <a href="#" className="hover:text-blue-800"><FaFacebookF /></a>
            <a href="#" className="hover:text-blue-800"><FaWhatsapp /></a>
          </div>
        </div>
      </div>

      <hr className="my-4 mx-6" />
      <div className="text-center text-sm text-gray-500 pb-6">
        © 2025 Felege Ghioon Technology. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
