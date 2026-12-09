import { useState } from "react";
import { Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    setMessage(
      "Form validated! Real login will be connected in the backend phase.",
    );
  }

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-cream-100 via-cream-50 to-cream-200 px-4 py-12">
      <div className="pointer-events-none absolute -left-16 top-10 h-64 w-64 rounded-full bg-cream-300/60 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-cream-300/50 blur-3xl" />

      <div className="relative w-full max-w-md rounded-3xl bg-white/90 p-8 shadow-xl shadow-cream-300/60 ring-1 ring-cream-200 backdrop-blur">
        <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-cocoa-700 text-xl font-extrabold text-cream-50">
          S
        </div>

        <h1 className="mt-4 text-center text-3xl font-extrabold text-cocoa-800">
          Welcome Back
        </h1>

        <p className="mt-2 text-center text-cocoa-600">
          Login to your ShopSphere account
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-cocoa-700">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setMessage("");
              }}
              placeholder="Enter your email"
              required
              className="w-full rounded-xl border-2 border-cream-300 px-4 py-3 text-cocoa-800 outline-none transition focus:border-cocoa-400 focus:ring-4 focus:ring-cream-200"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-cocoa-700">
              Password
            </label>

            <div className="flex overflow-hidden rounded-xl border-2 border-cream-300 transition focus-within:border-cocoa-400 focus-within:ring-4 focus-within:ring-cream-200">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setMessage("");
                }}
                placeholder="Enter your password"
                required
                className="w-full px-4 py-3 outline-none"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="px-4 text-sm font-semibold text-cocoa-600"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-cocoa-700 py-3 font-bold text-cream-50 shadow-lg shadow-cream-300 transition hover:bg-cocoa-600"
          >
            Login
          </button>
        </form>

        {message && (
          <p className="mt-5 rounded-xl bg-cream-100 p-3 text-center text-sm font-medium text-cocoa-700 ring-1 ring-cream-300">
            {message}
          </p>
        )}

        <p className="mt-6 text-center text-cocoa-600">
          Don&apos;t have an account?{" "}
          <Link
            to="/register"
            className="font-bold text-cocoa-800 underline decoration-2 underline-offset-2"
          >
            Register
          </Link>
        </p>
      </div>
    </section>
  );
}

export default Login;
