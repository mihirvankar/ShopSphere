import { useState } from "react";

function Profile() {
  const [name, setName] = useState("Mihir");
  const [email, setEmail] = useState("mihir@example.com");
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setMessage("Profile updated successfully!");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream-100 via-cream-50 to-cream-200 px-4 py-12">
      <div className="mx-auto max-w-2xl overflow-hidden rounded-3xl bg-white shadow-xl shadow-cream-300 ring-1 ring-cream-200">
        <div className="h-2 w-full bg-gradient-to-r from-cream-200 via-cream-300 to-cream-200" />

        <div className="p-8">
          <h1 className="text-3xl font-extrabold text-cocoa-800">My Profile</h1>
          <p className="mt-1 text-cocoa-600">
            Manage your personal account information.
          </p>

          <div className="mt-8 flex items-center gap-4 rounded-2xl bg-cream-100 p-4 ring-1 ring-cream-300">
            <div className="grid h-16 w-16 place-items-center rounded-full bg-cocoa-700 text-2xl font-bold text-cream-50 shadow-lg shadow-cream-300">
              {name.charAt(0).toUpperCase()}
            </div>

            <div>
              <h2 className="text-xl font-semibold text-cocoa-800">{name}</h2>
              <p className="text-cocoa-600">{email}</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-cocoa-700">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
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
                required
                className="w-full rounded-xl border-2 border-cream-300 px-4 py-3 text-cocoa-800 outline-none transition focus:border-cocoa-400 focus:ring-4 focus:ring-cream-200"
              />
            </div>

            <button
              type="submit"
              className="rounded-full bg-cocoa-700 px-7 py-3 font-bold text-cream-50 shadow-lg shadow-cream-300 transition hover:bg-cocoa-600"
            >
              Save Changes
            </button>

            {message && (
              <p className="font-semibold text-cocoa-700">{message}</p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}

export default Profile;
