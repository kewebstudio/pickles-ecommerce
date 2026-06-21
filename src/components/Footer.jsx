import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

import logo from "../assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-[#3B1F12] text-white">
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-12 md:py-16">

        {/* Desktop Footer */}
        <div className="hidden md:grid md:grid-cols-4 gap-12">

          {/* About */}
          <div>
            <img
              src={logo}
              alt="Hyderabad Pickles"
              className="h-20 mb-5"
            />

            <p className="text-gray-300 leading-relaxed">
              Authentic homemade Hyderabad pickles crafted with
              traditional recipes, premium ingredients, and rich
              Andhra flavors.
            </p>

            <div className="flex gap-4 mt-6">
              <a
                href="#"
                className="w-11 h-11 rounded-full bg-[#1877F2] flex items-center justify-center hover:scale-110 transition"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-gradient-to-r from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] flex items-center justify-center hover:scale-110 transition"
              >
                <FaInstagram />
              </a>

              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 rounded-full bg-[#25D366] flex items-center justify-center hover:scale-110 transition"
              >
                <FaWhatsapp />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold text-[#D4A017] mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-300">
              <li><Link to="/" className="hover:text-[#D4A017]">Home</Link></li>
              <li><Link to="/shop" className="hover:text-[#D4A017]">Shop</Link></li>
              <li><Link to="/about" className="hover:text-[#D4A017]">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-[#D4A017]">Contact</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-xl font-semibold text-[#D4A017] mb-5">
              Categories
            </h3>

            <ul className="space-y-3 text-gray-300">
              <li>Mango Pickle</li>
              <li>Gongura Pickle</li>
              <li>Lemon Pickle</li>
              <li>Chicken Pickle</li>
              <li>Mutton Pickle</li>
              <li>Prawns Pickle</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-semibold text-[#D4A017] mb-5">
              Contact Us
            </h3>

            <div className="space-y-4 text-gray-300">

              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-[#D4A017] mt-1" />
                <span>Hyderabad, Telangana</span>
              </div>

              <div className="flex items-center gap-3">
                <FaPhoneAlt className="text-[#D4A017]" />
                <span>+91 98765 43210</span>
              </div>

              <div className="flex items-center gap-3">
                <FaEnvelope className="text-[#D4A017]" />
                <span>info@hyderabadpickles.com</span>
              </div>

            </div>
          </div>

        </div>

        {/* Mobile Footer */}
        <div className="md:hidden">

          {/* Brand */}
          <div className="text-center">

            <img
              src={logo}
              alt="Hyderabad Pickles"
              className="h-20 mx-auto mb-4"
            />

            <h3 className="text-xl font-bold">
              Hyderabad Pickles
            </h3>

            <p className="text-sm text-gray-300 mt-2 max-w-xs mx-auto leading-relaxed">
              Authentic homemade pickles prepared with
              traditional Andhra recipes and premium ingredients.
            </p>

            {/* Social Icons */}
            <div className="flex justify-center gap-4 mt-6">

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[#1877F2] flex items-center justify-center"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gradient-to-r from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] flex items-center justify-center"
              >
                <FaInstagram />
              </a>

              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center"
              >
                <FaWhatsapp />
              </a>

            </div>
          </div>

          {/* Contact Card */}
          <div className="bg-white/5 rounded-2xl p-4 mt-8">

            <div className="flex items-center gap-3 mb-3">
              <FaPhoneAlt className="text-[#D4A017]" />
              <span className="text-sm text-gray-300">
                +91 98765 43210
              </span>
            </div>

            <div className="flex items-center gap-3 mb-3">
              <FaEnvelope className="text-[#D4A017]" />
              <span className="text-sm text-gray-300 break-all">
                info@hyderabadpickles.com
              </span>
            </div>

            <div className="flex items-center gap-3">
              <FaMapMarkerAlt className="text-[#D4A017]" />
              <span className="text-sm text-gray-300">
                Hyderabad, Telangana
              </span>
            </div>

          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 mt-8 pt-5 text-center">
          <p className="text-xs md:text-sm text-gray-400">
            © {new Date().getFullYear()} Hyderabad Pickles. All Rights Reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;