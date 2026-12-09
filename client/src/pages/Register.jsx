import { useState } from "react";
import { Link } from "react-router-dom";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    setMessage("");
    setError("");

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setMessage(
      "Form validated! Account creation will be connected in the backend phase.",
    );
  }

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-cream-200 via-cream-50 to-cream-100 px-4 py-12">
      <div className="pointer-events-none absolute -left-20 bottom-10 h-72 w-72 rounded-full bg-cream-300/60 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-cream-300/50 blur-3xl" />

      <div className="relative w-full max-w-md rounded-3xl bg-white/90 p-8 shadow-xl shadow-cream-300/60 ring-1 ring-cream-200 backdrop-blur">
        <h1 className="text-center text-3xl font-extrabold text-cocoa-800">
          Create Account
        </h1>

        <p className="mt-2 text-center text-cocoa-600">
          Join the ShopSphere marketplace
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-cocoa-700">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Enter your full name"
              required
              className="w-full rounded-xl border-2 border-cream-300 px-4 py-3 text-cocoa-800 outline-none transition focus:border-cocoa-400 focus:ring-4 focus:ring-cream-200"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-cocoa-700">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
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
                  setError("");
                }}
                placeholder="Minimum 8 characters"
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

          <div>
            <label className="mb-2 block text-sm font-semibold text-cocoa-700">
              Confirm Password
            </label>
            <input
              type={showPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(event) => {
                setConfirmPassword(event.target.value);
                setError("");
              }}
              placeholder="Re-enter your password"
              required
              className="w-full rounded-xl border-2 border-cream-300 px-4 py-3 text-cocoa-800 outline-none transition focus:border-cocoa-400 focus:ring-4 focus:ring-cream-200"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-cocoa-700 py-3 font-bold text-cream-50 shadow-lg shadow-cream-300 transition hover:bg-cocoa-600"
          >
            Create Account
          </button>
        </form>

        {error && (
          <p className="mt-5 rounded-xl bg-cream-100 p-3 text-center text-sm font-medium text-cocoa-800 ring-1 ring-cocoa-400">
            {error}
          </p>
        )}

        {message && (
          <p className="mt-5 rounded-xl bg-cream-100 p-3 text-center text-sm font-medium text-cocoa-700 ring-1 ring-cream-300">
            {message}
          </p>
        )}

        <p className="mt-6 text-center text-cocoa-600">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-bold text-cocoa-800 underline decoration-2 underline-offset-2"
          >
            Login
          </Link>
        </p>
      </div>
    </section>
  );
}

export default Register;
