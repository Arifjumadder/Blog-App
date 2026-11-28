import React from 'react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from "axios"

const Register = () => {
  const [inputs, setInputs] = useState({
    username: "",
    email: "",
    password: "",
  })
  const [err, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate()

  const handleChange = e => {
    setInputs(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async e => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      await axios.post("/api/auth/register", inputs)
      navigate("/login")
    } catch (err) {
      setError(err.response?.data || "Something went wrong.")
    } finally {
      setLoading(false)
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-paper dark:bg-stone-950 px-4">
      <div className="w-full max-w-sm flex flex-col items-center gap-6">
        <Link to="/" className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-50">
          Blog App<span className="text-brand-600 dark:text-brand-400">.</span>
        </Link>
      <form onSubmit={handleSubmit} className="bg-white dark:bg-stone-900 rounded-lg border border-stone-200 dark:border-stone-800 shadow-sm p-8 w-full max-w-sm flex flex-col gap-4">
        <h1 className="font-serif text-3xl font-bold text-stone-900 dark:text-stone-50 text-center">Register</h1>

        <input
          required
          type="text"
          placeholder="Username"
          name="username"
          onChange={handleChange}
          className="border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 rounded-md px-3 py-2 text-sm outline-none focus:border-brand-400"
        />
        <input
          required
          type="email"
          placeholder="Email"
          name="email"
          onChange={handleChange}
          className="border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 rounded-md px-3 py-2 text-sm outline-none focus:border-brand-400"
        />
        <input
          required
          type="password"
          placeholder="Password"
          name="password"
          onChange={handleChange}
          className="border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 rounded-md px-3 py-2 text-sm outline-none focus:border-brand-400"
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-brand-700 text-white rounded-md py-2.5 text-sm font-medium hover:bg-brand-800 disabled:opacity-50"
        >
          {loading ? "Creating account…" : "Register"}
        </button>

        {err && <p className="text-red-500 text-sm text-center">{typeof err === "string" ? err : "Registration failed."}</p>}

        <span className="text-sm text-stone-500 dark:text-stone-400 text-center">
          Already have an account? <Link to="/login" className="text-brand-600 dark:text-brand-400 hover:underline">Login</Link>
        </span>
      </form>
      </div>
    </div>
  )
}

export default Register
