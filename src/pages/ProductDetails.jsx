import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { products } from "../data/products";
import { FaArrowLeft, FaStar, FaShoppingCart } from "react-icons/fa";

const ProductDetails = ({ addToCart }) => {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-3xl font-bold text-[#7A1E1E]">
          Product Not Found
        </h2>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart({
      ...product,
      quantity,
    });
  };

  return (
    <div className="min-h-screen pt-28 bg-[#FFF8F0] px-5 md:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Back */}
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-[#7A1E1E] font-medium mb-8"
        >
          <FaArrowLeft />
          Back to Shop
        </Link>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Image */}
          <div className="bg-white rounded-3xl shadow-lg overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-[500px] object-cover"
            />
          </div>

          {/* Details */}
          <div>
            <span className="bg-[#D4A017] text-white px-4 py-2 rounded-full text-sm">
              {product.category}
            </span>

            <h1 className="text-4xl md:text-5xl font-bold text-[#7A1E1E] mt-5">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-1 text-[#D4A017] mt-4">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />

              <span className="ml-2 text-gray-600">
                (4.9 Rating)
              </span>
            </div>

            {/* Description */}
            <p className="text-gray-600 leading-relaxed mt-6 text-lg">
              {product.description}
            </p>

            {/* Weight */}
            <div className="mt-6">
              <span className="font-semibold text-[#2C1810]">
                Weight:
              </span>

              <span className="ml-2 text-gray-600">
                {product.weight}
              </span>
            </div>

            {/* Price */}
            <div className="mt-6">
              <h2 className="text-5xl font-bold text-[#7A1E1E]">
                ₹{product.price}
              </h2>
            </div>

            {/* Quantity */}
            <div className="mt-8">
              <h3 className="font-semibold mb-3">
                Quantity
              </h3>

              <div className="flex items-center gap-4">
                <button
                  onClick={() =>
                    quantity > 1 &&
                    setQuantity(quantity - 1)
                  }
                  className="w-12 h-12 rounded-full bg-white shadow-md text-xl"
                >
                  -
                </button>

                <span className="text-xl font-semibold">
                  {quantity}
                </span>

                <button
                  onClick={() =>
                    setQuantity(quantity + 1)
                  }
                  className="w-12 h-12 rounded-full bg-white shadow-md text-xl"
                >
                  +
                </button>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 mt-10">
              <button
                onClick={handleAddToCart}
                className="bg-[#7A1E1E] hover:bg-[#5d1515] text-white px-8 py-4 rounded-xl font-semibold flex items-center gap-3"
              >
                <FaShoppingCart />
                Add to Cart
              </button>

              <Link
                to="/checkout"
                className="bg-[#D4A017] hover:bg-[#b88a12] text-white px-8 py-4 rounded-xl font-semibold"
              >
                Buy Now
              </Link>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 mt-10">
              <div className="bg-white p-4 rounded-2xl shadow">
                <h4 className="font-semibold text-[#7A1E1E]">
                  Homemade
                </h4>
                <p className="text-sm text-gray-600">
                  Traditional recipes
                </p>
              </div>

              <div className="bg-white p-4 rounded-2xl shadow">
                <h4 className="font-semibold text-[#7A1E1E]">
                  Fresh Batch
                </h4>
                <p className="text-sm text-gray-600">
                  Prepared regularly
                </p>
              </div>

              <div className="bg-white p-4 rounded-2xl shadow">
                <h4 className="font-semibold text-[#7A1E1E]">
                  Premium Quality
                </h4>
                <p className="text-sm text-gray-600">
                  Best ingredients
                </p>
              </div>

              <div className="bg-white p-4 rounded-2xl shadow">
                <h4 className="font-semibold text-[#7A1E1E]">
                  Fast Delivery
                </h4>
                <p className="text-sm text-gray-600">
                  Across Hyderabad
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;