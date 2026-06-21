import { Link } from "react-router-dom";
import { products } from "../data/products";
import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";

const BestSellers = () => {
  const bestSellers = products.filter(
    (product) => product.bestseller === true
  );

  return (
    <section className="py-14 md:py-20 px-4 md:px-10 bg-[#FFF8F0]">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-8 md:mb-14">
          <h2 className="text-3xl md:text-5xl font-bold text-[#7A1E1E] mb-3">
            Best Sellers
          </h2>

          <p className="text-sm md:text-base text-gray-600 max-w-2xl mx-auto">
            Discover Hyderabad's most loved homemade pickles prepared
            with authentic recipes and premium ingredients.
          </p>
        </div>

        {/* Products */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {bestSellers.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl md:rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group"
            >
              <Link to={`/product/${product.id}`}>
                <div className="overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-32 md:h-64 object-cover group-hover:scale-110 transition duration-500"
                  />
                </div>
              </Link>

              <div className="p-3 md:p-5">
                {/* Stars */}
                <div className="flex items-center gap-1 text-yellow-500 mb-2 text-xs md:text-sm">
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                </div>

                {/* Name */}
                <h3 className="text-sm md:text-xl font-semibold text-[#2C1810] line-clamp-1">
                  {product.name}
                </h3>

                {/* Description */}
                <p className="hidden md:block text-sm text-gray-500 mt-2 line-clamp-2">
                  {product.description}
                </p>

                {/* Price + Button */}
                <div className="flex items-center justify-between mt-3 md:mt-5">
                  <span className="text-lg md:text-2xl font-bold text-[#7A1E1E]">
                    ₹{product.price}
                  </span>

                  <Link
                    to={`/product/${product.id}`}
                    className="bg-[#7A1E1E] text-white text-xs md:text-sm px-3 py-1.5 md:px-4 md:py-2 rounded-lg md:rounded-xl hover:bg-[#5e1313] transition"
                  >
                    View
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestSellers;