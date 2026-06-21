import { Link } from "react-router-dom";
import { FaTrash, FaArrowLeft } from "react-icons/fa";

const Cart = ({
  cartItems,
  increaseQty,
  decreaseQty,
  removeFromCart,
}) => {
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen pt-28 px-5 flex flex-col items-center justify-center bg-[#FFF8F0]">
        <h1 className="text-4xl font-bold text-[#7A1E1E] mb-4">
          Your Cart is Empty
        </h1>

        <p className="text-gray-600 mb-8">
          Add your favorite pickles to start shopping.
        </p>

        <Link
          to="/shop"
          className="bg-[#7A1E1E] text-white px-6 py-3 rounded-xl"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 px-5 md:px-10 bg-[#FFF8F0]">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="flex items-center gap-4 mb-10">
          <Link
            to="/shop"
            className="text-[#7A1E1E]"
          >
            <FaArrowLeft />
          </Link>

          <h1 className="text-4xl font-bold text-[#7A1E1E]">
            Shopping Cart
          </h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-3xl p-5 shadow-md flex flex-col md:flex-row gap-5"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full md:w-40 h-40 object-cover rounded-2xl"
                />

                <div className="flex-1">
                  <h3 className="text-2xl font-semibold text-[#2C1810]">
                    {item.name}
                  </h3>

                  <p className="text-[#7A1E1E] font-bold text-xl mt-2">
                    ₹{item.price}
                  </p>

                  <div className="flex items-center gap-4 mt-5">
                    <button
                      onClick={() => decreaseQty(item.id)}
                      className="w-10 h-10 rounded-full bg-gray-100 text-lg"
                    >
                      -
                    </button>

                    <span className="font-semibold text-lg">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => increaseQty(item.id)}
                      className="w-10 h-10 rounded-full bg-gray-100 text-lg"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex flex-col justify-between">
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 self-end"
                  >
                    <FaTrash size={18} />
                  </button>

                  <span className="font-bold text-[#7A1E1E] text-xl">
                    ₹{item.price * item.quantity}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="bg-white rounded-3xl p-8 shadow-lg h-fit sticky top-28">
            <h2 className="text-2xl font-bold text-[#7A1E1E] mb-6">
              Order Summary
            </h2>

            <div className="space-y-4">
              <div className="flex justify-between">
                <span>Items</span>
                <span>{cartItems.length}</span>
              </div>

              <div className="flex justify-between">
                <span>Shipping</span>
                <span>Free</span>
              </div>

              <hr />

              <div className="flex justify-between text-xl font-bold text-[#7A1E1E]">
                <span>Total</span>
                <span>₹{total}</span>
              </div>
            </div>

            <Link
              to="/checkout"
              className="block w-full text-center bg-[#7A1E1E] hover:bg-[#5d1515] text-white py-4 rounded-xl mt-8 font-semibold"
            >
              Proceed to Checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;