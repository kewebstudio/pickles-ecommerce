import { motion } from "framer-motion";
import {
  FaLeaf,
  FaPepperHot,
  FaShippingFast,
  FaAward,
} from "react-icons/fa";

const features = [
  {
    id: 1,
    icon: <FaLeaf size={28} />,
    title: "100% Homemade",
    description:
      "Traditional recipes with authentic homemade flavors.",
  },
  {
    id: 2,
    icon: <FaPepperHot size={28} />,
    title: "Premium Ingredients",
    description:
      "Fresh ingredients, quality spices and premium oils.",
  },
  {
    id: 3,
    icon: <FaShippingFast size={28} />,
    title: "Fast Delivery",
    description:
      "Quick delivery across Hyderabad with secure packaging.",
  },
  {
    id: 4,
    icon: <FaAward size={28} />,
    title: "Authentic Taste",
    description:
      "Traditional Andhra and Hyderabad-style flavors.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-14 md:py-20 px-4 md:px-10 bg-[#FFF8F0]">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-8 md:mb-14">
          <h2 className="text-3xl md:text-5xl font-bold text-[#7A1E1E] mb-3">
            Why Choose Us
          </h2>

          <p className="text-sm md:text-base text-gray-600 max-w-2xl mx-auto">
            Authentic homemade pickle flavors with quality, freshness,
            and tradition.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl md:rounded-3xl p-4 md:p-8 shadow-md hover:shadow-xl transition-all duration-300 text-center"
            >
              <div className="w-12 h-12 md:w-20 md:h-20 mx-auto rounded-full bg-[#7A1E1E]/10 flex items-center justify-center text-[#7A1E1E] mb-3 md:mb-6">
                {feature.icon}
              </div>

              <h3 className="text-sm md:text-xl font-bold text-[#2C1810] mb-2">
                {feature.title}
              </h3>

              <p className="text-xs md:text-base text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;