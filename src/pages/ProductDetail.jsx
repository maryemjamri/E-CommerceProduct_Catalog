import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import Loader from "../components/Loader";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import { addToWishlist } from "../redux/wishlistSlice";
import { addReview } from "../redux/reviewsSlice";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [username, setUsername] = useState("");

  const dispatch = useDispatch();
  const reviews = useSelector((state) => state.reviews[id] || []);

  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((res) => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching product:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <Loader />;
  if (!product) return <p className="text-red-600">Product not found.</p>;

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    alert(`${product.title} added to cart! ✅`);
  };

  const handleAddToWishlist = () => {
    dispatch(addToWishlist(product));
    alert(`${product.title} added to wishlist ❤️`);
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!username || !comment || rating === 0) {
      alert("Please fill all fields and give a rating ⭐");
      return;
    }

    const newReview = {
      username,
      rating,
      comment,
      date: new Date().toLocaleString(),
    };

    dispatch(addReview({ productId: id, review: newReview }));
    setUsername("");
    setComment("");
    setRating(0);
  };

  return (
    <section className="py-8">
      <Link
        to="/products"
        className="inline-block mb-6 text-blue-600 hover:underline"
      >
        ← Back to Products
      </Link>

      <div className="grid md:grid-cols-2 gap-10">
        <div className="flex justify-center items-center">
          <img
            src={product.image}
            alt={product.title}
            className="w-72 h-72 object-contain"
          />
        </div>

        <div>
          <h2 className="text-3xl font-bold mb-4">{product.title}</h2>
          <p className="text-gray-600 mb-4">{product.category}</p>
          <p className="text-lg mb-4">{product.description}</p>
          <p className="text-2xl font-semibold text-green-600 mb-4">
            ${product.price}
          </p>

          <div className="flex items-center mb-6">
            <span className="text-yellow-500 text-lg">⭐</span>
            <span className="ml-2">
              {product.rating?.rate} / 5 ({product.rating?.count} reviews)
            </span>
          </div>

          <div className="flex gap-4">
            <button
              onClick={handleAddToCart}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Add to Cart
            </button>
            <button
              onClick={handleAddToWishlist}
              className="bg-pink-500 text-white px-6 py-2 rounded-lg hover:bg-pink-600 transition"
            >
              ❤️ Wishlist
            </button>
          </div>
        </div>
      </div>

      {/* ⭐ Review Section */}
      <div className="mt-12">
        <h3 className="text-2xl font-bold mb-4">Customer Reviews</h3>

        {/* Review Form */}
        <form
          onSubmit={handleSubmitReview}
          className="mb-6 p-4 border rounded-lg bg-gray-50"
        >
          <input
            type="text"
            placeholder="Your name"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="border p-2 w-full mb-2 rounded"
          />

          {/* Stars */}
          <div className="flex gap-1 mb-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                type="button"
                key={star}
                onClick={() => setRating(star)}
                className={`text-2xl ${
                  star <= rating ? "text-yellow-500" : "text-gray-400"
                }`}
              >
                ⭐
              </button>
            ))}
          </div>

          <textarea
            placeholder="Write your review..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="border p-2 w-full mb-2 rounded"
          ></textarea>

          <button
            type="submit"
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Submit Review
          </button>
        </form>

        {/* Reviews List */}
        {reviews.length === 0 ? (
          <p className="text-gray-600">No reviews yet. Be the first!</p>
        ) : (
          <ul className="space-y-4">
            {reviews.map((rev, i) => (
              <li key={i} className="p-4 border rounded bg-white shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="font-bold">{rev.username}</span>
                  <span className="text-yellow-500">
                    {"⭐".repeat(rev.rating)}
                  </span>
                </div>
                <p className="text-gray-700 mt-2">{rev.comment}</p>
                <small className="text-gray-500">{rev.date}</small>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default ProductDetails;
