import { Link } from "react-router-dom";

import { getCategoryTheme } from "../categoryTheme";

function ProductCard(props) {
  const theme = getCategoryTheme(props.category);

  return (
    <div
      className={`group flex flex-col overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-cream-200 transition duration-300 hover:-translate-y-1.5 hover:shadow-xl ${theme.ring}`}
    >
      <div className={`h-1.5 w-full bg-gradient-to-r ${theme.gradient}`} />

      <div className="relative h-56 overflow-hidden bg-cream-100">
        <img
          src={props.image}
          alt={props.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />

        <span
          className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold ${theme.chip}`}
        >
          {props.category}
        </span>

        <button
          onClick={props.onToggleWishlist}
          aria-label={
            props.isWishlisted ? "Remove from wishlist" : "Add to wishlist"
          }
          className={`absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full text-xl shadow-md backdrop-blur transition ${
            props.isWishlisted
              ? "bg-cocoa-700 text-cream-50"
              : "bg-white/90 text-cocoa-400 hover:text-cocoa-700"
          }`}
        >
          {props.isWishlisted ? "♥" : "♡"}
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h2 className="text-lg font-bold text-cocoa-800">{props.name}</h2>

        <p className="mt-1 text-2xl font-extrabold text-cocoa-700">
          ₹{props.price.toLocaleString("en-IN")}
        </p>

        <div className="mt-auto space-y-2 pt-4">
          <button
            onClick={props.addToCart}
            className="w-full rounded-xl bg-cocoa-700 px-4 py-2.5 font-semibold text-cream-50 shadow-md shadow-cream-300 transition hover:bg-cocoa-600"
          >
            Add to Cart
          </button>

          <Link
            to={`/product/${props.id}`}
            className={`block w-full rounded-xl border-2 border-cream-300 px-4 py-2 text-center font-semibold transition hover:bg-cream-100 ${theme.text}`}
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
