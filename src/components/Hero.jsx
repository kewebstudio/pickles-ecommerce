import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import heroImage from "../assets/hero.png";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Hyderabad Pickles"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/55" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10 w-full">
        <div className="max-w-3xl">
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block bg-[#D4A017] text-[#2C1810] px-5 py-2 rounded-full font-semibold mb-6"
          >
            Authentic Homemade Pickles
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-5xl md:text-7xl font-bold text-white leading-tight"
          >
            Taste The
            <span className="block text-[#D4A017]">
              Authentic Flavors
            </span>
            Of Hyderabad
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="text-lg md:text-xl text-gray-200 mt-6 max-w-2xl"
          >
            Freshly prepared homemade pickles crafted with traditional
            recipes, premium ingredients, and authentic Andhra spices.
            Delivered straight to your doorstep.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1 }}
            className="flex flex-wrap gap-4 mt-8"
          >
            <Link
              to="/shop"
              className="bg-[#7A1E1E] hover:bg-[#5e1313] text-white px-8 py-4 rounded-full font-semibold transition"
            >
              Shop Now
            </Link>

            <Link
              to="/about"
              className="border-2 border-white text-white hover:bg-white hover:text-[#2C1810] px-8 py-4 rounded-full font-semibold transition"
            >
              Learn More
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3 }}
            className="grid grid-cols-3 gap-6 mt-14"
          >
            <div>
              <h3 className="text-3xl font-bold text-[#D4A017]">
                12+
              </h3>
              <p className="text-gray-300 text-sm">
                Pickle Varieties
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-[#D4A017]">
                100%
              </h3>
              <p className="text-gray-300 text-sm">
                Homemade
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-[#D4A017]">
                Fresh
              </h3>
              <p className="text-gray-300 text-sm">
                Every Batch
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;