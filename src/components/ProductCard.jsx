import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <Link
      to={`/products/${product.id}`}
      className="border rounded-lg p-4 shadow hover:shadow-lg transition block bg-white dark:bg-gray-800"
    >
      <img
        src={product.image}
        alt={product.title}
        className="h-40 w-full object-contain mb-4"
      />
      <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">
        {product.title}
      </h3>
      <p className="text-green-600 font-bold dark:text-green-400">
        ${product.price}
      </p>
    </Link>
  );
}

export default ProductCard;
