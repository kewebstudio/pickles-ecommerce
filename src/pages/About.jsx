import { motion } from "framer-motion";
import familyCollection from "../assets/pickle-collection.png";

const About = () => {
  return (
    <div className="pt-24 bg-[#FFF8F0] min-h-screen">
      {/* Hero Section */}
      <section className="py-16 px-5 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-[#D4A017] font-semibold uppercase tracking-wider">
                About Us
              </span>

              <h1 className="text-4xl md:text-6xl font-bold text-[#7A1E1E] mt-4 mb-6">
                Bringing Authentic Hyderabad Flavors To Your Home
              </h1>

              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                We specialize in traditional homemade pickles prepared
                using authentic family recipes passed down through
                generations. Every batch is made with premium
                ingredients, carefully selected spices, and lots of love.
              </p>

              <p className="text-gray-600 text-lg leading-relaxed">
                From classic Mango Pickle to flavorful Chicken, Mutton,
                and Prawns Pickles, we bring the rich taste of Hyderabad
                directly to your dining table.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <img
                src={familyCollection}
                alt="Hyderabad Pickles Collection"
                className="w-full rounded-3xl shadow-xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-5 md:px-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-3xl p-8 text-center shadow-lg">
              <h3 className="text-4xl font-bold text-[#7A1E1E]">12+</h3>
              <p className="text-gray-600 mt-2">Pickle Varieties</p>
            </div>

            <div className="bg-white rounded-3xl p-8 text-center shadow-lg">
              <h3 className="text-4xl font-bold text-[#7A1E1E]">100%</h3>
              <p className="text-gray-600 mt-2">Homemade</p>
            </div>

            <div className="bg-white rounded-3xl p-8 text-center shadow-lg">
              <h3 className="text-4xl font-bold text-[#7A1E1E]">Fresh</h3>
              <p className="text-gray-600 mt-2">Every Batch</p>
            </div>

            <div className="bg-white rounded-3xl p-8 text-center shadow-lg">
              <h3 className="text-4xl font-bold text-[#7A1E1E]">Quality</h3>
              <p className="text-gray-600 mt-2">Ingredients</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 px-5 md:px-10 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-[#7A1E1E] mb-6">
            Our Story
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed">
            Our journey began with a passion for preserving traditional
            Hyderabad flavors. We believe that great pickles are more
            than just a side dish—they are memories, traditions, and
            family recipes brought to life.
          </p>

          <p className="text-gray-600 text-lg leading-relaxed mt-6">
            Every jar is prepared with care, ensuring the perfect balance
            of taste, aroma, and authenticity. Whether it's Veg or
            Non-Veg Pickles, our goal is to deliver homemade goodness to
            every customer.
          </p>
        </div>
      </section>

      {/* Process */}
<section className="py-14 md:py-20 px-4 md:px-10">
  <div className="max-w-7xl mx-auto">
    <div className="text-center mb-10 md:mb-14">
      <h2 className="text-3xl md:text-5xl font-bold text-[#7A1E1E] mb-3">
        How We Prepare
      </h2>

      <p className="text-gray-600 max-w-3xl mx-auto">
        Every jar is carefully crafted using authentic homemade methods,
        premium ingredients, and strict quality standards to ensure
        freshness and unforgettable taste.
      </p>
    </div>

    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
      
      {/* Step 1 */}
      <div className="bg-white rounded-3xl p-5 md:p-8 shadow-lg hover:shadow-xl transition">
        <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-[#7A1E1E] text-white flex items-center justify-center font-bold text-lg md:text-2xl mb-4">
          01
        </div>

        <h3 className="text-lg md:text-xl font-bold text-[#7A1E1E] mb-3">
          Fresh Selection
        </h3>

        <p className="text-sm md:text-base text-gray-600 leading-relaxed">
          We handpick fresh vegetables, meats, seafood, and aromatic
          ingredients from trusted suppliers.
        </p>
      </div>

      {/* Step 2 */}
      <div className="bg-white rounded-3xl p-5 md:p-8 shadow-lg hover:shadow-xl transition">
        <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-[#7A1E1E] text-white flex items-center justify-center font-bold text-lg md:text-2xl mb-4">
          02
        </div>

        <h3 className="text-lg md:text-xl font-bold text-[#7A1E1E] mb-3">
          Traditional Recipes
        </h3>

        <p className="text-sm md:text-base text-gray-600 leading-relaxed">
          Authentic family recipes and traditional spice blends are used
          to create the rich Hyderabad taste.
        </p>
      </div>

      {/* Step 3 */}
      <div className="bg-white rounded-3xl p-5 md:p-8 shadow-lg hover:shadow-xl transition">
        <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-[#7A1E1E] text-white flex items-center justify-center font-bold text-lg md:text-2xl mb-4">
          03
        </div>

        <h3 className="text-lg md:text-xl font-bold text-[#7A1E1E] mb-3">
          Hygienic Preparation
        </h3>

        <p className="text-sm md:text-base text-gray-600 leading-relaxed">
          Every batch is prepared under clean conditions with careful
          quality checks to maintain freshness and safety.
        </p>
      </div>

      {/* Step 4 */}
      <div className="bg-white rounded-3xl p-5 md:p-8 shadow-lg hover:shadow-xl transition">
        <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-[#7A1E1E] text-white flex items-center justify-center font-bold text-lg md:text-2xl mb-4">
          04
        </div>

        <h3 className="text-lg md:text-xl font-bold text-[#7A1E1E] mb-3">
          Fresh Delivery
        </h3>

        <p className="text-sm md:text-base text-gray-600 leading-relaxed">
          Pickles are securely packed and delivered quickly to preserve
          authentic flavor, aroma, and freshness.
        </p>
      </div>

    </div>
  </div>
</section>


    </div>
  );
};

export default About;