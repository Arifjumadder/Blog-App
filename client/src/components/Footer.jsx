import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { AuthContext } from '../context/authContext'

const FooterLink = ({ to, children }) => (
  <li>
    <Link
      to={to}
      className="group inline-flex items-center gap-2 text-sm text-stone-400 hover:text-white transition"
    >
      <span className="w-1 h-1 rounded-full bg-stone-600 group-hover:bg-brand-400 transition" />
      {children}
    </Link>
  </li>
)

const Heading = ({ children }) => (
  <div className="mb-5">
    <h3 className="text-xs font-semibold text-white uppercase tracking-widest">{children}</h3>
    <span className="block w-8 h-0.5 bg-brand-500 mt-2 rounded-full" />
  </div>
)

const Footer = () => {
  const { currentUser } = useContext(AuthContext)
  const [categories, setCategories] = useState([])

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get("/api/categories")
        setCategories(res.data.slice(0, 8))
      } catch (err) {
        console.log(err)
      }
    }
    fetchCategories()
  }, [])

  return (
    <footer className="mt-16 bg-stone-900 text-stone-300 border-t-[3px] border-t-brand-600 dark:border-t-brand-500">
      <div className="max-w-6xl mx-auto px-4 pt-12 pb-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-x-10 gap-y-10">
        {/* Brand + call to action */}
        <div className="sm:col-span-2 lg:col-span-5">
          <Link to="/" className="font-serif text-2xl font-bold text-white">
            Blog App<span className="text-brand-400">.</span>
          </Link>
          <p className="mt-3 text-sm text-stone-400 max-w-sm leading-relaxed">
            A place to read, write and share ideas. Publish your thoughts, follow
            topics you care about and join the conversation.
          </p>
          <Link
            to="/write"
            className="inline-block mt-5 bg-brand-600 hover:bg-brand-500 text-white text-sm font-medium px-5 py-2.5 rounded-md transition"
          >
            Start writing
          </Link>
        </div>

        {/* Quick links (site + account) */}
        <div className="lg:col-span-3">
          <Heading>Quick links</Heading>
          <ul className="flex flex-col gap-3">
            <FooterLink to="/">Home</FooterLink>
            <FooterLink to="/write">Write a post</FooterLink>
            {currentUser ? (
              <>
                <FooterLink to={`/profile/${currentUser.username}`}>My profile</FooterLink>
                {currentUser.role === "admin" && <FooterLink to="/admin">Admin dashboard</FooterLink>}
              </>
            ) : (
              <>
                <FooterLink to="/login">Login</FooterLink>
                <FooterLink to="/register">Create an account</FooterLink>
              </>
            )}
          </ul>
        </div>

        {/* Categories in two columns so the list stays short */}
        {categories.length > 0 && (
          <div className="lg:col-span-4">
            <Heading>Categories</Heading>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
              {categories.map((c) => (
                <FooterLink key={c.id} to={`/?cat=${c.slug}`}>
                  {c.name}
                </FooterLink>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="border-t border-stone-800 bg-black/20">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-1 text-xs text-stone-500">
          <span>© {new Date().getFullYear()} Blog App. All rights reserved.</span>
          <span>Built with React, Node.js &amp; MySQL</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
