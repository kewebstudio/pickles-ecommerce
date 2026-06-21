import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ShoppingCart } from "lucide-react";
import logo from "../assets/logo.png";

const Navbar = ({ cartCount = 0 }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <img
              src={logo}
              alt="Hyderabad Pickles"
              className="h-12 w-auto"
            />

            <div>
              <h1 className="text-xl font-bold text-[#7A1E1E]">
                Hyderabad Pickles
              </h1>

              <p className="text-xs text-gray-500">
                Homemade & Authentic
              </p>
            </div>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `font-medium transition ${
                    isActive
                      ? "text-[#7A1E1E]"
                      : "text-gray-700 hover:text-[#7A1E1E]"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            {/* Cart */}
            <Link
              to="/cart"
              className="relative p-2 rounded-full hover:bg-gray-100 transition"
            >
              <ShoppingCart
                size={24}
                className="text-[#7A1E1E]"
              />

              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#D4A017] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Order Now Button */}
            <Link
              to="/shop"
              className="hidden md:flex bg-[#7A1E1E] hover:bg-[#5d1515] text-white px-5 py-2.5 rounded-full font-medium transition"
            >
              Order Now
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden"
            >
              {isOpen ? (
                <X size={28} className="text-[#7A1E1E]" />
              ) : (
                <Menu size={28} className="text-[#7A1E1E]" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-5 border-t">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `font-medium ${
                      isActive
                        ? "text-[#7A1E1E]"
                        : "text-gray-700"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}

              <Link
                to="/shop"
                onClick={() => setIsOpen(false)}
                className="bg-[#7A1E1E] text-white px-5 py-3 rounded-xl text-center font-medium"
              >
                Order Now
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;