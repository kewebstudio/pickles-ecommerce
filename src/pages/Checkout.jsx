import { useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

const Checkout = ({ cartItems = [] }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    pincode: "",
  });

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(
      "Order placed successfully! Payment integration can be added later."
    );

    console.log(formData);
    console.log(cartItems);
  };

  return (
    <div className="min-h-screen pt-28 px-5 md:px-10 bg-[#FFF8F0]">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="flex items-center gap-4 mb-10">
          <Link to="/cart" className="text-[#7A1E1E]">
            <FaArrowLeft />
          </Link>

          <h1 className="text-4xl font-bold text-[#7A1E1E]">
            Checkout
          </h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Form */}
          <div className="lg:col-span-2 bg-white rounded-3xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-[#7A1E1E] mb-6">
              Delivery Information
            </h2>

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                required
                value={formData.fullName}
                onChange={handleChange}
                className="w-full border rounded-xl px-4 py-3 outline-none focus:border-[#7A1E1E]"
              />

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                required
                value={formData.phone}
                onChange={handleChange}
                className="w-full border rounded-xl px-4 py-3 outline-none focus:border-[#7A1E1E]"
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                className="w-full border rounded-xl px-4 py-3 outline-none focus:border-[#7A1E1E]"
              />

              <textarea
                rows="4"
                name="address"
                placeholder="Delivery Address"
                required
                value={formData.address}
                onChange={handleChange}
                className="w-full border rounded-xl px-4 py-3 outline-none focus:border-[#7A1E1E]"
              />

              <div className="grid md:grid-cols-2 gap-5">
                <input
                  type="text"
                  name="city"
                  placeholder="City"
                  required
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full border rounded-xl px-4 py-3 outline-none focus:border-[#7A1E1E]"
                />

                <input
                  type="text"
                  name="pincode"
                  placeholder="Pincode"
                  required
                  value={formData.pincode}
                  onChange={handleChange}
                  className="w-full border rounded-xl px-4 py-3 outline-none focus:border-[#7A1E1E]"
                />
              </div>

              {/* Payment Method */}
              <div>
                <h3 className="font-semibold text-lg mb-3">
                  Payment Method
                </h3>

                <div className="space-y-3">
                  <label className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment"
                      defaultChecked
                    />
                    Cash On Delivery
                  </label>

                  <label className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment"
                    />
                    UPI / GPay / PhonePe
                  </label>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#7A1E1E] hover:bg-[#5d1515] text-white py-4 rounded-xl font-semibold transition"
              >
                Place Order
              </button>
            </form>
          </div>

          {/* Summary */}
          <div className="bg-white rounded-3xl shadow-lg p-8 h-fit sticky top-28">
            <h2 className="text-2xl font-bold text-[#7A1E1E] mb-6">
              Order Summary
            </h2>

            <div className="space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between"
                >
                  <span>
                    {item.name} × {item.quantity}
                  </span>

                  <span>
                    ₹{item.price * item.quantity}
                  </span>
                </div>
              ))}

              <hr />

              <div className="flex justify-between">
                <span>Shipping</span>
                <span>Free</span>
              </div>

              <div className="flex justify-between text-xl font-bold text-[#7A1E1E]">
                <span>Total</span>
                <span>₹{total}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;