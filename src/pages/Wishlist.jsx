import { useSelector, useDispatch } from "react-redux";
import { removeFromWishlist, clearWishlist } from "../redux/wishlistSlice";
import { Link } from "react-router-dom";

function Wishlist() {
  const wishlist = useSelector((state) => state.wishlist.items);
  const dispatch = useDispatch();

  if (wishlist.length === 0) {
    return (
      <section className="py-8">
        <h2 className="text-2xl font-bold mb-6">Wishlist</h2>
        <p className="text-gray-600">Your wishlist is empty ❤️</p>
      </section>
    );
  }

  return (
    <section className="py-8">
      <h2 className="text-2xl font-bold mb-6">Wishlist ❤️</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {wishlist.map((item) => (
          <div key={item.id} className="border p-4 rounded-lg shadow">
            <img
              src={item.image}
              alt={item.title}
              className="h-40 w-full object-contain mb-4"
            />
            <h3 className="font-semibold">{item.title}</h3>
            <p className="text-green-600 font-bold">${item.price}</p>

            <div className="flex gap-2 mt-2">
              <Link
                to={`/products/${item.id}`}
                className="text-blue-600 hover:underline"
              >
                View
              </Link>
              <button
                onClick={() => dispatch(removeFromWishlist(item.id))}
                className="text-red-500 hover:underline"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={() => dispatch(clearWishlist())}
        className="mt-6 bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition"
      >
        Clear Wishlist
      </button>
    </section>
  );
}

export default Wishlist;
