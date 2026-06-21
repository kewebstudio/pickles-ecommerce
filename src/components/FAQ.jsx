import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const faqs = [
  {
    question: "How long do your pickles stay fresh?",
    answer:
      "Our homemade pickles stay fresh for up to 6 months when stored in a cool and dry place using a clean, dry spoon.",
  },
  {
    question: "Do you use preservatives?",
    answer:
      "No. We prepare our pickles using traditional recipes and high-quality ingredients without artificial preservatives.",
  },
  {
    question: "Do you deliver across Hyderabad?",
    answer:
      "Yes, we deliver across Hyderabad and selected nearby locations with fast and secure packaging.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept UPI, Google Pay, PhonePe, Debit Cards, Credit Cards, Net Banking, and Cash on Delivery where available.",
  },
  {
    question: "How soon will my order be delivered?",
    answer:
      "Orders are usually delivered within 1-3 business days in Hyderabad depending on your location.",
  },
  {
    question: "Can I order both Veg and Non-Veg pickles together?",
    answer:
      "Absolutely. You can mix and match any of our Veg and Non-Veg pickles in a single order.",
  },
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-20 px-5 md:px-10 bg-[#FFF8F0]">
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold text-[#7A1E1E] mb-4">
            Frequently Asked Questions
          </h2>

          <p className="text-gray-600">
            Everything you need to know about our homemade Hyderabad pickles.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-5">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className="font-semibold text-[#2C1810] text-lg">
                  {faq.question}
                </span>

                {activeIndex === index ? (
                  <FaChevronUp className="text-[#7A1E1E]" />
                ) : (
                  <FaChevronDown className="text-[#7A1E1E]" />
                )}
              </button>

              {activeIndex === index && (
                <div className="px-5 pb-5 text-gray-600 leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;