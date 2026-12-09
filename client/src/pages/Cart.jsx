import { Link } from "react-router-dom";

import { getCategoryTheme } from "../categoryTheme";

function Cart({ cart, increaseQuantity, decreaseQuantity, removeFromCart }) {
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <section className="min-h-screen bg-gradient-to-b from-cream-50 via-cream-100/60 to-cream-200 px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-extrabold text-cocoa-800 sm:text-4xl">
          Your Shopping Cart
        </h1>
        <p className="mt-2 text-cocoa-600">
          {itemCount} item{itemCount === 1 ? "" : "s"} ready to checkout
        </p>

        {cart.length === 0 ? (
          <div className="mt-8 rounded-3xl bg-white p-12 text-center shadow-sm ring-1 ring-cream-200">
            <p className="text-5xl">🛒</p>
            <h2 className="mt-4 text-xl font-bold text-cocoa-800">
              Your cart is empty
            </h2>
            <p className="mt-2 text-cocoa-600">
              Add something warm from the store.
            </p>
            <Link
              to="/"
              className="mt-6 inline-block rounded-full bg-cocoa-700 px-7 py-3 font-semibold text-cream-50 shadow-md shadow-cream-300 transition hover:bg-cocoa-600"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="mt-8 space-y-4">
            {cart.map((item) => {
              const theme = getCategoryTheme(item.category);

              return (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-5 overflow-hidden rounded-2xl bg-white p-4 shadow-sm ring-1 ring-cream-200"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`h-16 w-16 shrink-0 overflow-hidden rounded-xl ${theme.soft}`}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div>
                      <h2 className="text-lg font-bold text-cocoa-800">
                        {item.name}
                      </h2>
                      <span
                        className={`mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-semibold ${theme.chip}`}
                      >
                        {item.category}
                      </span>
                      <p className="mt-1 text-sm text-cocoa-600">
                        ₹{item.price.toLocaleString("en-IN")} × {item.quantity}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => decreaseQuantity(item.id)}
                      className="h-9 w-9 rounded-full bg-cream-200 font-bold text-cocoa-700 transition hover:bg-cream-300"
                    >
                      -
                    </button>

                    <span className="w-6 text-center font-bold text-cocoa-800">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => increaseQuantity(item.id)}
                      className="h-9 w-9 rounded-full bg-cocoa-700 font-bold text-cream-50 transition hover:bg-cocoa-600"
                    >
                      +
                    </button>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="ml-2 rounded-full bg-cream-200 px-4 py-2 text-sm font-semibold text-cocoa-700 transition hover:bg-cream-300"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-cocoa-800 px-8 py-6 text-cream-50 shadow-lg shadow-cream-300">
              <div>
                <p className="text-sm uppercase tracking-wide text-cream-300">
                  Grand total
                </p>
                <h2 className="text-3xl font-extrabold">
                  ₹{totalPrice.toLocaleString("en-IN")}
                </h2>
              </div>

              <button className="rounded-full bg-cream-100 px-7 py-3 font-bold text-cocoa-800 transition hover:bg-white">
                Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default Cart;
