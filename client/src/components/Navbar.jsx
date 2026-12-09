import { Link } from "react-router-dom";

function Navbar({ cartCount, wishlistCount }) {
  return (
    <nav className="sticky top-0 z-50 border-b border-cream-200 bg-cream-50/95 backdrop-blur">
      <div className="h-1 w-full bg-gradient-to-r from-cream-200 via-cream-300 to-cream-200" />

      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link to="/" className="flex items-center gap-2 text-2xl font-extrabold">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-cocoa-700 text-cream-50 shadow-md shadow-cream-300">
            S
          </span>
          <span className="text-cocoa-800">ShopSphere</span>
        </Link>

        <div className="flex flex-wrap items-center gap-1 text-sm font-semibold text-cocoa-700">
          <Link
            to="/"
            className="rounded-full px-3 py-2 transition hover:bg-cream-200 hover:text-cocoa-800"
          >
            Home
          </Link>

          <Link
            to="/wishlist"
            className="flex items-center gap-1.5 rounded-full px-3 py-2 transition hover:bg-cream-200 hover:text-cocoa-800"
          >
            Wishlist
            <span className="rounded-full bg-cream-200 px-2 py-0.5 text-xs font-bold text-cocoa-700">
              {wishlistCount}
            </span>
          </Link>

          <Link
            to="/cart"
            className="flex items-center gap-1.5 rounded-full px-3 py-2 transition hover:bg-cream-200 hover:text-cocoa-800"
          >
            Cart
            <span className="rounded-full bg-cocoa-700 px-2 py-0.5 text-xs font-bold text-cream-50">
              {cartCount}
            </span>
          </Link>

          <Link
            to="/login"
            className="rounded-full px-3 py-2 transition hover:bg-cream-200 hover:text-cocoa-800"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="rounded-full bg-cocoa-700 px-4 py-2 text-cream-50 shadow-md shadow-cream-300 transition hover:bg-cocoa-600"
          >
            Register
          </Link>

          <Link
            to="/profile"
            className="rounded-full px-3 py-2 transition hover:bg-cream-200 hover:text-cocoa-800"
          >
            Profile
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
