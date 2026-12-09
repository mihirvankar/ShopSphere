import { useState } from "react";

import HeroSection from "../components/HeroSection";
import ProductCard from "../components/ProductCard";
import { getCategoryTheme } from "../categoryTheme";

function Home({ products, addToCart, wishlist, toggleWishlist }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOption, setSortOption] = useState("default");

  const categories = [
    "All",
    ...new Set(products.map((product) => product.category)),
  ];

  const filteredProducts = products
    .filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortOption) {
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "name-asc":
          return a.name.localeCompare(b.name);
        case "name-desc":
          return b.name.localeCompare(a.name);
        default:
          return 0;
      }
    });

  return (
    <>
      <HeroSection />

      <section
        id="products"
        className="bg-gradient-to-b from-cream-50 via-cream-100/60 to-cream-200/60 px-6 py-14"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-cocoa-500">
                Trending now
              </p>
              <h1 className="mt-1 text-3xl font-extrabold text-cocoa-800 sm:text-4xl">
                Our Products
              </h1>
            </div>

            <p className="text-sm font-medium text-cocoa-600">
              Showing{" "}
              <span className="font-bold text-cocoa-800">
                {filteredProducts.length}
              </span>{" "}
              of {products.length} products
            </p>
          </div>

          <div className="mt-7 flex flex-wrap gap-4">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              className="w-full max-w-md rounded-full border-2 border-transparent bg-white px-5 py-3 text-cocoa-800 shadow-sm outline-none ring-1 ring-cream-300 transition focus:border-cocoa-400 focus:ring-4 focus:ring-cream-200"
            />

            <select
              value={sortOption}
              onChange={(event) => setSortOption(event.target.value)}
              className="rounded-full border-2 border-transparent bg-white px-5 py-3 font-medium text-cocoa-700 shadow-sm outline-none ring-1 ring-cream-300 transition focus:border-cocoa-400 focus:ring-4 focus:ring-cream-200"
            >
              <option value="default">Default Sorting</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
              <option value="name-desc">Name: Z to A</option>
            </select>
          </div>

          <div className="mb-9 mt-6 flex flex-wrap gap-3">
            {categories.map((category) => {
              const theme = getCategoryTheme(category);
              const isSelected = selectedCategory === category;

              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-5 py-2 text-sm font-bold transition ${
                    isSelected
                      ? "bg-cocoa-700 text-cream-50 shadow-md"
                      : `${theme.soft} ${theme.text} ring-1 ring-cream-300 hover:shadow-sm`
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="rounded-2xl bg-white py-14 text-center shadow-sm ring-1 ring-cream-200">
              <h2 className="text-xl font-semibold text-cocoa-800">
                No products found
              </h2>
              <p className="mt-2 text-cocoa-500">
                Try another search or category.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  price={product.price}
                  image={product.image}
                  category={product.category}
                  addToCart={() => addToCart(product)}
                  isWishlisted={wishlist.includes(product.id)}
                  onToggleWishlist={() => toggleWishlist(product.id)}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default Home;
