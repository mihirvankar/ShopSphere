import { Link, useParams } from "react-router-dom";

import { getCategoryTheme } from "../categoryTheme";

function ProductDetails({ products, addToCart, wishlist, toggleWishlist }) {
  const { id } = useParams();

  const product = products.find((item) => String(item.id) === id);

  if (!product) {
    return (
      <section className="min-h-screen bg-gradient-to-b from-cream-50 to-cream-200 px-6 py-16 text-center">
        <h1 className="text-2xl font-bold text-cocoa-800">Product not found</h1>
        <p className="mt-2 text-cocoa-600">
          This product does not exist or was removed.
        </p>

        <Link
          to="/"
          className="mt-6 inline-block rounded-full bg-cocoa-700 px-6 py-3 font-semibold text-cream-50 transition hover:bg-cocoa-600"
        >
          Back to products
        </Link>
      </section>
    );
  }

  const theme = getCategoryTheme(product.category);
  const isWishlisted = wishlist.includes(product.id);

  return (
    <section className="min-h-screen bg-gradient-to-b from-cream-50 via-cream-100/50 to-cream-200 px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <Link
          to="/"
          className="text-sm font-semibold text-cocoa-600 hover:text-cocoa-800 hover:underline"
        >
          &larr; Back to products
        </Link>

        <div className="mt-6 grid grid-cols-1 gap-10 overflow-hidden rounded-3xl bg-white p-6 shadow-xl shadow-cream-300 ring-1 ring-cream-200 md:grid-cols-2">
          <div className={`overflow-hidden rounded-2xl ${theme.soft}`}>
            <img
              src={product.image}
              alt={product.name}
              className="h-96 w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-center">
            <span
              className={`w-fit rounded-full px-3 py-1 text-xs font-bold ${theme.chip}`}
            >
              {product.category}
            </span>

            <h1 className="mt-3 text-3xl font-extrabold text-cocoa-800">
              {product.name}
            </h1>

            <p className="mt-4 text-3xl font-extrabold text-cocoa-700">
              ₹{product.price.toLocaleString("en-IN")}
            </p>

            <p className="mt-5 leading-relaxed text-cocoa-600">
              {product.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={() => addToCart(product)}
                className="rounded-full bg-cocoa-700 px-8 py-3.5 font-bold text-cream-50 shadow-lg shadow-cream-300 transition hover:bg-cocoa-600"
              >
                Add to Cart
              </button>

              <button
                onClick={() => toggleWishlist(product.id)}
                className={`rounded-full border-2 px-8 py-3.5 font-bold transition ${
                  isWishlisted
                    ? "border-cocoa-700 bg-cream-200 text-cocoa-700"
                    : "border-cream-300 text-cocoa-700 hover:border-cocoa-400 hover:bg-cream-100"
                }`}
              >
                {isWishlisted ? "♥ Saved" : "♡ Wishlist"}
              </button>
            </div>

            <div className="mt-8 flex flex-wrap gap-2 text-xs font-semibold text-cocoa-600">
              <span className="rounded-full bg-cream-100 px-3 py-1.5 text-cocoa-700 ring-1 ring-cream-300">
                Free delivery above ₹499
              </span>
              <span className="rounded-full bg-cream-100 px-3 py-1.5 text-cocoa-700 ring-1 ring-cream-300">
                7 day replacement
              </span>
              <span className="rounded-full bg-cream-100 px-3 py-1.5 text-cocoa-700 ring-1 ring-cream-300">
                Secure payment
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;
