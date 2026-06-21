import Hero from "../components/Hero";
import Categories from "../components/Categories";
import BestSellers from "../components/BestSellers";
import WhyChooseUs from "../components/WhyChooseUs";
import Reviews from "../components/Reviews";
import FAQ from "../components/FAQ";

import familyCollection from "../assets/pickle-collection.png";

const Home = () => {
  return (
    <>
      <Hero />

      {/* Collection Banner */}
      <section className="py-16 px-5 md:px-10 bg-[#FFF8F0]">
        <div className="max-w-7xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl shadow-xl">
            <img
              src={familyCollection}
              alt="Pickle Collection"
              className="w-full h-[300px] md:h-[500px] object-cover"
            />

            <div className="absolute inset-0 bg-black/45 flex items-center justify-center">
              <div className="text-center px-5">
                <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
                  Authentic Hyderabad Pickles
                </h2>

                <p className="text-gray-200 text-lg md:text-xl max-w-3xl mx-auto">
                  Discover traditional homemade flavors crafted with
                  premium ingredients and authentic recipes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Categories />

      <BestSellers />

      <WhyChooseUs />

      <Reviews />

      <FAQ />
    </>
  );
};

export default Home;