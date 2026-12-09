import { Link } from "react-router-dom";

import { getCategoryTheme } from "../categoryTheme";

function Wishlist({ products, wishlist, toggleWishlist }) {
  const wishlistProducts = products.filter((product) =>
    wishlist.includes(product.id),
  );

  return (
    <section className="min-h-screen bg-gradient-to-b from-cream-50 via-cream-100/60 to-cream-200 px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-3xl font-extrabold text-cocoa-800 sm:text-4xl">
          My Wishlist{" "}
          <span className="text-cocoa-400">
            ♥
          </span>
        </h1>

        {wishlistProducts.length === 0 ? (
          <div className="mt-8 rounded-3xl bg-white p-12 text-center shadow-sm ring-1 ring-cream-200">
            <p className="text-5xl">💛</p>
            <h2 className="mt-4 text-xl font-semibold text-cocoa-800">
              Your wishlist is empty
            </h2>

            <p className="mt-2 text-cocoa-600">
              Save your favourite products to see them here.
            </p>

            <Link
              to="/"
              className="mt-6 inline-block rounded-full bg-cocoa-700 px-7 py-3 font-semibold text-cream-50 shadow-md shadow-cream-300 transition hover:bg-cocoa-600"
            >
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {wishlistProducts.map((product) => {
              const theme = getCategoryTheme(product.category);

              return (
                <div
                  key={product.id}
                  className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-cream-200"
                >
                  <div className={`h-1.5 bg-gradient-to-r ${theme.gradient}`} />

                  <div className="relative">
                    <img
                      src={product.image}
                      alt={product.name}
                      className={`h-48 w-full object-cover ${theme.soft}`}
                    />

                    <span
                      className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold ${theme.chip}`}
                    >
                      {product.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h2 className="text-lg font-bold text-cocoa-800">
                      {product.name}
                    </h2>

                    <p className="mt-1 text-xl font-extrabold text-cocoa-700">
                      ₹{product.price.toLocaleString("en-IN")}
                    </p>

                    <div className="mt-auto space-y-2 pt-4">
                      <Link
                        to={`/product/${product.id}`}
                        className="block rounded-xl bg-cocoa-700 px-4 py-2.5 text-center font-semibold text-cream-50 shadow-md shadow-cream-300 transition hover:bg-cocoa-600"
                      >
                        View Details
                      </Link>

                      <button
                        onClick={() => toggleWishlist(product.id)}
                        className="w-full rounded-xl border-2 border-cream-300 px-4 py-2 font-semibold text-cocoa-700 transition hover:bg-cream-100"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default Wishlist;
