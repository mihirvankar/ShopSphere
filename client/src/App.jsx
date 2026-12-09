import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import ProductDetails from "./pages/ProductDetails";
import Wishlist from "./pages/Wishlist";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import { getProducts } from "./api";

function App() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  // Load the catalog from the backend instead of hardcoding it here
  useEffect(() => {
    let ignore = false;

    getProducts()
      .then((data) => {
        if (!ignore) {
          setProducts(data);
          setError("");
        }
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setIsLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, []);

  function addToCart(product) {
    setCart((currentCart) => {
      const existingProduct = currentCart.find(
        (item) => item.id === product.id,
      );

      if (existingProduct) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...currentCart, { ...product, quantity: 1 }];
    });
  }

  function increaseQuantity(id) {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  }

  function decreaseQuantity(id) {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  function removeFromCart(id) {
    setCart((currentCart) => currentCart.filter((item) => item.id !== id));
  }

  function toggleWishlist(productId) {
    setWishlist((currentWishlist) =>
      currentWishlist.includes(productId)
        ? currentWishlist.filter((id) => id !== productId)
        : [...currentWishlist, productId],
    );
  }

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <>
      <Navbar cartCount={cartCount} wishlistCount={wishlist.length} />

      {isLoading && (
        <section className="grid min-h-screen place-items-center bg-gradient-to-br from-cream-100 via-cream-50 to-cream-200 px-8 py-12 text-center">
          <div>
            <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-cream-300 border-t-cocoa-700" />
            <p className="mt-5 font-medium text-cocoa-600">
              Loading products...
            </p>
          </div>
        </section>
      )}

      {!isLoading && error && (
        <section className="grid min-h-screen place-items-center bg-gradient-to-br from-cream-100 via-cream-50 to-cream-200 px-8 py-12 text-center">
          <div className="rounded-3xl bg-white p-10 shadow-xl shadow-cream-300 ring-1 ring-cream-200">
            <h1 className="text-2xl font-bold text-cocoa-800">
              Could not load products
            </h1>
            <p className="mt-2 text-cocoa-600">{error}</p>
            <p className="mt-4 rounded-xl bg-cream-100 p-3 text-sm text-cocoa-700 ring-1 ring-cream-300">
              Make sure the backend is running on http://localhost:5000.
            </p>
          </div>
        </section>
      )}

      {!isLoading && !error && (
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<Profile />} />
          <Route
            path="/"
            element={
              <Home
                products={products}
                addToCart={addToCart}
                wishlist={wishlist}
                toggleWishlist={toggleWishlist}
              />
            }
          />

          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                increaseQuantity={increaseQuantity}
                decreaseQuantity={decreaseQuantity}
                removeFromCart={removeFromCart}
              />
            }
          />

          <Route
            path="/product/:id"
            element={
              <ProductDetails
                products={products}
                addToCart={addToCart}
                wishlist={wishlist}
                toggleWishlist={toggleWishlist}
              />
            }
          />

          <Route
            path="/wishlist"
            element={
              <Wishlist
                products={products}
                wishlist={wishlist}
                toggleWishlist={toggleWishlist}
              />
            }
          />

          <Route
            path="*"
            element={
              <div className="grid min-h-screen place-items-center bg-gradient-to-br from-cream-100 via-cream-50 to-cream-200 p-12 text-center">
                <div>
                  <h1 className="text-6xl font-extrabold text-cocoa-400">
                    404
                  </h1>
                  <p className="mt-3 text-xl font-semibold text-cocoa-700">
                    Page Not Found
                  </p>
                </div>
              </div>
            }
          />
        </Routes>
      )}
    </>
  );
}

export default App;
