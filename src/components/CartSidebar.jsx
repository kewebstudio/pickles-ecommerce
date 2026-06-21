import { FaTimes, FaPlus, FaMinus, FaTrash } from "react-icons/fa";
import { Link } from "react-router-dom";

const CartSidebar = ({
isOpen,
setIsOpen,
cartItems,
increaseQty,
decreaseQty,
removeFromCart,
}) => {
const total = cartItems.reduce(
(sum, item) => sum + item.price * item.quantity,
0
);

return (
<>
{/* Overlay */}
<div
className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
onClick={() => setIsOpen(false)}
/>

```
  {/* Sidebar */}
  <div
    className={`fixed top-0 right-0 h-full w-[350px] bg-white z-50 shadow-2xl transition-transform duration-300 ${
      isOpen ? "translate-x-0" : "translate-x-full"
    }`}
  >
    {/* Header */}
    <div className="flex items-center justify-between p-5 border-b">
      <h2 className="text-2xl font-bold text-[#7A1E1E]">
        Shopping Cart
      </h2>

      <button onClick={() => setIsOpen(false)}>
        <FaTimes size={20} />
      </button>
    </div>

    {/* Empty Cart */}
    {cartItems.length === 0 ? (
      <div className="h-[80vh] flex flex-col items-center justify-center text-center px-5">
        <h3 className="text-xl font-semibold mb-2">
          Your cart is empty
        </h3>

        <p className="text-gray-500">
          Add your favorite pickles to get started.
        </p>
      </div>
    ) : (
      <>
        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex gap-3 border rounded-2xl p-3"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 object-cover rounded-xl"
              />

              <div className="flex-1">
                <h3 className="font-semibold text-[#2C1810]">
                  {item.name}
                </h3>

                <p className="text-[#7A1E1E] font-bold">
                  ₹{item.price}
                </p>

                <div className="flex items-center gap-3 mt-2">
                  <button
                    onClick={() => decreaseQty(item.id)}
                    className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
                  >
                    <FaMinus size={12} />
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() => increaseQty(item.id)}
                    className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
                  >
                    <FaPlus size={12} />
                  </button>
                </div>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-500"
              >
                <FaTrash />
              </button>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="border-t p-5">
          <div className="flex justify-between mb-4">
            <span className="font-semibold text-lg">
              Total
            </span>

            <span className="font-bold text-[#7A1E1E] text-xl">
              ₹{total}
            </span>
          </div>

          <Link
            to="/checkout"
            onClick={() => setIsOpen(false)}
            className="block w-full text-center bg-[#7A1E1E] text-white py-3 rounded-xl font-medium hover:bg-[#5e1313] transition"
          >
            Proceed to Checkout
          </Link>
        </div>
      </>
    )}
  </div>
</>

);
};

export default CartSidebar;
