import { useState } from "react";
import { Link } from "react-router-dom";
import { products } from "../data/products";
import {
  FaShoppingCart,
  FaHeart,
  FaStar,
  FaSearch,
} from "react-icons/fa";

const Shop = ({ addToCart, addToWishlist }) => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const categories = ["All", "Veg", "Non Veg"];

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      activeCategory === "All"
        ? true
        : product.category === activeCategory;

    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen pt-24 bg-[#FFF8F0] px-4 md:px-10">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-6 md:mb-12">
          <h1 className="text-3xl md:text-5xl font-bold text-[#7A1E1E] mb-3">
            Our Pickles Collection
          </h1>

          <p className="text-sm md:text-base text-gray-600 max-w-2xl mx-auto">
            Authentic homemade Hyderabad pickles.
          </p>
        </div>

        {/* Search */}
        <div className="max-w-md mx-auto mb-5">
          <div className="relative">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="text"
              placeholder="Search pickles..."
              value={searchTerm}
              onChange={(e) =>
                setSearchTerm(e.target.value)
              }
              className="w-full pl-11 pr-4 py-3 rounded-full border bg-white outline-none focus:border-[#7A1E1E]"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="flex justify-center flex-wrap gap-2 mb-8">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() =>
                setActiveCategory(category)
              }
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                activeCategory === category
                  ? "bg-[#7A1E1E] text-white"
                  : "bg-white text-[#7A1E1E] border"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Products */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl md:rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition"
            >
              <Link to={`/product/${product.id}`}>
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-32 md:h-64 object-cover hover:scale-105 transition duration-500"
                />
              </Link>

              <div className="p-3 md:p-5">
                {/* Stars */}
                <div className="flex gap-1 text-[#D4A017] text-xs md:text-sm mb-2">
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                </div>

                {/* Name */}
                <h3 className="text-sm md:text-xl font-bold text-[#2C1810] line-clamp-1">
                  {product.name}
                </h3>

                {/* Weight */}
                <p className="text-xs md:text-sm text-gray-500 mt-1">
                  {product.weight}
                </p>

                {/* Price */}
                <div className="flex items-center justify-between mt-3">
                  <span className="text-lg md:text-2xl font-bold text-[#7A1E1E]">
                    ₹{product.price}
                  </span>

                  <span className="hidden md:block text-xs bg-[#D4A017]/20 text-[#7A1E1E] px-3 py-1 rounded-full">
                    {product.category}
                  </span>
                </div>

                {/* Buttons */}
                <div className="flex gap-2 mt-3">
                  <button
                    onClick={() =>
                      addToCart({
                        ...product,
                        quantity: 1,
                      })
                    }
                    className="flex-1 bg-[#7A1E1E] text-white py-2 rounded-lg text-xs md:text-sm flex items-center justify-center gap-1"
                  >
                    <FaShoppingCart />
                    Cart
                  </button>

                  <button
                    onClick={() =>
                      addToWishlist(product)
                    }
                    className="w-9 md:w-12 bg-[#D4A017] text-white rounded-lg flex items-center justify-center"
                  >
                    <FaHeart />
                  </button>
                </div>

                <Link
                  to={`/product/${product.id}`}
                  className="block text-center mt-2 border border-[#7A1E1E] text-[#7A1E1E] py-2 rounded-lg text-xs md:text-sm font-medium hover:bg-[#7A1E1E] hover:text-white transition"
                >
                  View
                </Link>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <h3 className="text-2xl font-semibold text-[#7A1E1E]">
              No products found
            </h3>
          </div>
        )}
      </div>
    </div>
  );
};

export default Shop;