import { FaTimes, FaTrash, FaHeart } from "react-icons/fa";
import { Link } from "react-router-dom";

const WishlistSidebar = ({
  isOpen,
  setIsOpen,
  wishlistItems,
  removeFromWishlist,
}) => {
  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setIsOpen(false)}
      />

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-[350px] bg-white z-50 shadow-2xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b">
          <h2 className="text-2xl font-bold text-[#7A1E1E]">
            Wishlist
          </h2>

          <button onClick={() => setIsOpen(false)}>
            <FaTimes size={20} />
          </button>
        </div>

        {/* Empty Wishlist */}
        {wishlistItems.length === 0 ? (
          <div className="h-[80vh] flex flex-col items-center justify-center text-center px-5">
            <FaHeart className="text-5xl text-gray-300 mb-4" />

            <h3 className="text-xl font-semibold mb-2">
              Your wishlist is empty
            </h3>

            <p className="text-gray-500">
              Save your favorite pickles here.
            </p>
          </div>
        ) : (
          <div className="overflow-y-auto h-[calc(100%-80px)] p-4 space-y-4">
            {wishlistItems.map((item) => (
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

                  <p className="text-[#7A1E1E] font-bold mt-1">
                    ₹{item.price}
                  </p>

                  <Link
                    to={`/product/${item.id}`}
                    onClick={() => setIsOpen(false)}
                    className="inline-block mt-2 text-sm text-[#7A1E1E] font-medium hover:underline"
                  >
                    View Product
                  </Link>
                </div>

                <button
                  onClick={() => removeFromWishlist(item.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <FaTrash />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default WishlistSidebar;