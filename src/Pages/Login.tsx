import React, { useState } from "react"
import { heroSectionData } from "../assets/assets";
import { Link } from "react-router-dom";
import { BikeIcon, Loader2Icon, MailIcon, UserIcon } from "lucide-react";

function Login() {
  const [isLoginState, setIsLoginState] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault()
    setLoading(true);
    setTimeout(() => window.location.href = '/', 1000)
  }
  return (
    <div className="min-h-screen flex">
      {/* Left Side */}
      <div className="hidden lg:flex lg:w-1/2 bg-app-green relative items-center justify-center">
        <img src={heroSectionData.hero_image} alt="" className="absolute inset-0 object-cover h-full bg-center opacity-10" />
        <div className="relative text-center px-12">
          <h2 className="text-4xl font-semibold text-white mb-4">Welcome  to Khmer E-Commerce</h2>
          <p className="text-white/60 font-serif text-xl max-w-sm mx-auto">Fresh groceries and organic produce, delivered to your doorstep.</p>
        </div>
      </div>
      {/* Right side */}
<div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-10 bg-white">
  <div className="w-full max-w-md space-y-8">

    {/* form header message */}
    <div className="space-y-4">
      <Link
        to="/"
        className="flex items-center gap-2 text-2xl font-bold text-green-600"
      >
        <BikeIcon className="w-8 h-8" />
        <span>Khmer E-Commerce</span>
      </Link>

      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          {isLoginState
            ? "Sign in to your account"
            : "Sign up for an account"}
        </h1>

        <p className="mt-2 text-gray-600">
          {isLoginState
            ? "Don't have an account?"
            : "Already have an account?"}

          <button
            onClick={() => setIsLoginState(!isLoginState)}
            className="ml-2 font-semibold text-green-600 hover:text-green-500 transition"
          >
            {isLoginState ? "Create One" : "Sign in"}
          </button>
        </p>
      </div>
    </div>

    {/* login / Register form */}
    <form
      onSubmit={handleSubmit}
      className="space-y-5  p-8 rounded-2xl "
    >

      {/* Name */}
      {!isLoginState && (
        <label className="block">
          <span className="block mb-2 text-sm font-medium text-gray-700">
            Name
          </span>

          <div className="flex items-center border border-gray-300 rounded-xl px-4 py-3 bg-white focus-within:ring-2 focus-within:ring-green-500">
            <UserIcon className="w-5 h-5 text-gray-400 mr-3" />

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="Your name"
              className="w-full outline-none bg-transparent text-gray-700"
            />
          </div>
        </label>
      )}

      {/* Email */}
      <label className="block">
        <span className="block mb-2 text-sm font-medium text-gray-700">
          Email
        </span>

        <div className="flex items-center border border-gray-300 rounded-xl px-4 py-3 bg-white focus-within:ring-2 focus-within:ring-green-500">
          <MailIcon className="w-5 h-5 text-gray-400 mr-3" />

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="Your email"
            className="w-full outline-none bg-transparent text-gray-700"
          />
        </div>
      </label>

      {/* Password */}
      <label className="block">
        <span className="block mb-2 text-sm font-medium text-gray-700">
          Password
        </span>

        <div className="flex items-center border border-gray-300 rounded-xl px-4 py-3 bg-white focus-within:ring-2 focus-within:ring-green-500">
          <UserIcon className="w-5 h-5 text-gray-400 mr-3" />

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="••••••••"
            className="w-full outline-none bg-transparent text-gray-700"
          />
        </div>
      </label>

      {/* Submit button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-green-600 hover:bg-green-700 transition text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 disabled:opacity-70"
      >
        {loading ? (
          <Loader2Icon className="w-5 h-5 animate-spin" />
        ) : isLoginState ? (
          "Sign In"
        ) : (
          "Sign Up"
        )}
      </button>
    </form>
  </div>
</div>
    </div>
  )
}

export default Login
