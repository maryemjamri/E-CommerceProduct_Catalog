import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import logo from "../assets/brand-product-logo-badge-design_53876-58962.jpg";

export default function Navbar() {
  const cart = useSelector((state) => state.cart.items);
  const wishlist = useSelector((state) => state.wishlist.items);

  return (
    <>
      {/* Fixed Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-white dark:bg-gray-900 shadow-md p-4 flex justify-between items-center z-50">
        {/* Logo */}
        <div className="logo">
          <Link
            to="/"
            className="flex items-center text-2xl font-bold text-gray-900 dark:text-gray-100"
          >
            <img src={logo} alt="logo" className="w-12 h-12 rounded-xl" />
            <span className="ml-2">MyShop</span>
          </Link>
        </div>

        {/* Links */}
        <div className="flex items-center space-x-6">
          {/* Products */}
          <Link
            to="/products"
            className="
              text-xl font-bold text-black dark:text-gray-200
              border-b-2 border-transparent
              hover:border-blue-500
              pb-1 transition
            "
          >
            Products
          </Link>

          {/* Wishlist */}
          <div className="relative">
            <Link
              to="/wishlist"
              className="
                text-xl font-bold text-black dark:text-gray-200
                border-b-2 border-transparent
                hover:border-blue-500
                pb-1 transition
              "
            >
              Wishlist
            </Link>
            {wishlist.length > 0 && (
              <span className="absolute -top-2 -right-3 bg-pink-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                {wishlist.length}
              </span>
            )}
          </div>

          {/* Cart */}
          <div className="relative">
            <Link
              to="/cart"
              className="
                text-xl font-bold text-black dark:text-gray-200
                border-b-2 border-transparent
                hover:border-blue-500
                pb-1 transition
              "
            >
              Cart
            </Link>
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-3 bg-green-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                {cart.length}
              </span>
            )}
          </div>
        </div>
      </nav>

      {/* Spacer div so content below doesn't hide behind navbar */}
      <div className="h-20"></div>
    </>
  );
}
