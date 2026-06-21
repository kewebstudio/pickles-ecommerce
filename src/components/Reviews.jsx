import { motion } from "framer-motion";
import { FaStar, FaQuoteLeft } from "react-icons/fa";

const reviews = [
  {
    id: 1,
    name: "Priya Reddy",
    location: "Hyderabad",
    review:
      "The Mango Pickle tastes exactly like my grandmother used to make. Fresh, spicy and authentic!",
  },
  {
    id: 2,
    name: "Rahul Kumar",
    location: "Secunderabad",
    review:
      "Ordered Chicken Pickle and Boneless Chicken Pickle. Amazing flavor and quality. Highly recommended.",
  },
  {
    id: 3,
    name: "Sneha Patel",
    location: "Gachibowli",
    review:
      "Beautiful packaging and fast delivery. The Gongura Pickle is my absolute favorite.",
  },
];

const Reviews = () => {
  return (
    <section className="py-14 md:py-20 px-4 md:px-10 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-8 md:mb-14">
          <h2 className="text-3xl md:text-5xl font-bold text-[#7A1E1E] mb-3">
            What Our Customers Say
          </h2>

          <p className="text-sm md:text-base text-gray-600 max-w-2xl mx-auto">
            Loved by pickle enthusiasts across Hyderabad for our authentic
            homemade flavors.
          </p>
        </div>

        {/* Reviews */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              className="bg-[#FFF8F0] rounded-2xl md:rounded-3xl p-5 md:p-8 shadow-md hover:shadow-xl transition-all duration-300"
            >
              {/* Quote Icon */}
              <FaQuoteLeft className="text-[#D4A017] text-xl mb-3" />

              {/* Stars */}
              <div className="flex gap-1 text-[#D4A017] text-sm mb-3">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>

              {/* Review */}
              <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4 md:mb-6">
                "{review.review}"
              </p>

              {/* Customer */}
              <div className="border-t pt-3">
                <h4 className="font-bold text-sm md:text-lg text-[#2C1810]">
                  {review.name}
                </h4>

                <span className="text-xs md:text-sm text-gray-500">
                  {review.location}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;