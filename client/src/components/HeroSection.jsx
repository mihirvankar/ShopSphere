import { Link } from "react-router-dom";

function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-cream-100 via-cream-50 to-cream-200 px-6 py-16">
      <div className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full bg-cream-300/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 right-0 h-80 w-80 rounded-full bg-cream-300/50 blur-3xl" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-56 w-56 rounded-full bg-cream-200/70 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-cocoa-700 ring-1 ring-cream-300">
          <span className="h-2 w-2 animate-pulse rounded-full bg-cocoa-500" />
          India&apos;s newest marketplace
        </span>

        <h1 className="mt-6 max-w-3xl text-4xl font-extrabold leading-tight text-cocoa-800 sm:text-6xl">
          Shop everything.
          <br />
          <span className="text-cocoa-500">Love the price.</span>
        </h1>

        <p className="mt-5 max-w-xl text-lg text-cocoa-600">
          Fashion, electronics, beauty, home and more — discover products from
          multiple sellers in one warm, easy place.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#products"
            className="rounded-full bg-cocoa-700 px-7 py-3 font-bold text-cream-50 shadow-lg shadow-cream-300 transition hover:-translate-y-0.5 hover:bg-cocoa-600"
          >
            Explore Products
          </a>

          <Link
            to="/register"
            className="rounded-full bg-white/70 px-7 py-3 font-bold text-cocoa-700 ring-1 ring-cream-300 transition hover:bg-white"
          >
            Create Account
          </Link>
        </div>

        <div className="mt-10 grid max-w-2xl grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { value: "20+", label: "Products" },
            { value: "7", label: "Categories" },
            { value: "Free", label: "Delivery" },
            { value: "7 day", label: "Returns" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl bg-white/70 p-4 text-center ring-1 ring-cream-300 backdrop-blur"
            >
              <p className="text-xl font-extrabold text-cocoa-800">
                {stat.value}
              </p>
              <p className="text-xs uppercase tracking-wide text-cocoa-500">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
