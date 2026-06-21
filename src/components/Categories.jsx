import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaLeaf } from "react-icons/fa";
import { GiMeat } from "react-icons/gi";

const Categories = () => {
  const categories = [
    {
      title: "Veg Pickles",
      icon: <FaLeaf size={36} />,
      count: "7 Varieties",
      description:
        "Traditional homemade vegetarian pickles prepared with authentic recipes.",
      gradient: "from-green-500 to-green-700",
      link: "/shop?category=Veg",
    },
    {
      title: "Non Veg Pickles",
      icon: <GiMeat size={36} />,
      count: "5 Varieties",
      description:
        "Premium chicken, mutton and prawn pickles packed with Andhra flavors.",
      gradient: "from-[#7A1E1E] to-red-600",
      link: "/shop?category=Non Veg",
    },
  ];

  return (
    <section className="py-14 md:py-20 px-4 md:px-10 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-8 md:mb-14">
          <h2 className="text-3xl md:text-5xl font-bold text-[#7A1E1E] mb-3">
            Shop by Category
          </h2>

          <p className="text-sm md:text-base text-gray-600 max-w-2xl mx-auto">
            Explore our delicious collection of authentic homemade pickles.
          </p>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
            >
              <Link to={category.link}>
                <div
                  className={`bg-gradient-to-r ${category.gradient}
                  rounded-2xl md:rounded-3xl
                  p-5 md:p-10
                  text-white
                  shadow-lg hover:shadow-2xl
                  hover:-translate-y-2
                  transition-all duration-300`}
                >
                  <div className="mb-3 md:mb-5">
                    {category.icon}
                  </div>

                  <h3 className="text-xl md:text-3xl font-bold mb-2">
                    {category.title}
                  </h3>

                  <p className="text-sm md:text-base text-white/90 mb-4 md:mb-5 leading-relaxed">
                    {category.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-sm md:text-base font-medium">
                      {category.count}
                    </span>

                    <span className="bg-white text-[#7A1E1E] px-3 py-1.5 md:px-5 md:py-2 rounded-full text-sm md:text-base font-semibold">
                      Explore →
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;