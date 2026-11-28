import React, { useContext, useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import axios from "axios"
import moment from "moment"
import { AuthContext } from "../context/authContext"
import { HeartIcon, CommentIcon } from "../components/Icons"

const Home = () => {
  const location = useLocation()
  const { currentUser } = useContext(AuthContext)
  const params = new URLSearchParams(location.search)
  const cat = params.get("cat")
  const search = params.get("search")

  const [posts, setPosts] = useState([])
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 })
  const [sort, setSort] = useState("newest")
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)

  // Reset to page 1 whenever the category or search term changes.
  useEffect(() => {
    setPage(1)
  }, [cat, search])

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      try {
        const query = new URLSearchParams()
        if (cat) query.set("cat", cat)
        if (search) query.set("search", search)
        query.set("sort", sort)
        query.set("page", page)
        query.set("limit", 9)

        const res = await axios.get(`/api/posts?${query.toString()}`)
        setPosts(res.data.posts)
        setPagination(res.data.pagination)
      } catch (err) {
        console.log(err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [cat, search, sort, page])

  const getText = (html) => {
    const doc = new DOMParser().parseFromString(html, "text/html")
    return doc.body.textContent
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {!search && !cat && page === 1 && (
        <section className="mb-10 pb-10 border-b border-stone-200 dark:border-stone-800">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700 dark:text-brand-400 mb-4">
            The Blog App community
          </p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold leading-tight text-stone-900 dark:text-stone-50 max-w-2xl">
            Ideas worth sharing, stories worth reading.
          </h1>
          <p className="mt-4 text-stone-600 dark:text-stone-400 max-w-xl leading-relaxed">
            Read what others are writing, or publish your own post in a few minutes.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/write" className="bg-brand-700 text-white font-medium text-sm px-5 py-2.5 rounded-md hover:bg-brand-800 transition">
              Start writing
            </Link>
            {!currentUser && (
              <Link to="/register" className="border border-stone-300 dark:border-stone-700 text-stone-800 dark:text-stone-200 font-medium text-sm px-5 py-2.5 rounded-md hover:bg-stone-100 dark:hover:bg-stone-900 transition">
                Create an account
              </Link>
            )}
          </div>
        </section>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="text-sm text-stone-500 dark:text-stone-400">
          {search && <>Search results for &ldquo;{search}&rdquo; · </>}
          {cat && <>Category: {cat} · </>}
          {pagination.total} post{pagination.total !== 1 ? "s" : ""}
        </div>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 rounded-md px-2 py-1.5 text-sm outline-none"
        >
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="popular">Most viewed</option>
          <option value="mostliked">Most liked</option>
        </select>
      </div>

      {loading ? (
        <div className="text-center text-stone-400 dark:text-stone-500 py-16">Loading…</div>
      ) : !posts.length ? (
        <div className="text-center text-stone-400 dark:text-stone-500 py-16">No posts found.</div>
      ) : (
        <div className="flex flex-col gap-5">
          {posts.map((post) => (
            <article
              key={post.id}
              className="flex flex-col md:flex-row gap-6 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-lg p-4 md:p-5 hover:border-stone-300 dark:hover:border-stone-700 hover:shadow-md dark:hover:shadow-black/30 transition"
            >
              {post.img && (
                <Link to={`/post/${post.slug}`} className="md:w-64 shrink-0">
                  <img
                    src={post.img}
                    alt={post.title}
                    className="w-full h-48 md:h-full object-cover rounded-lg"
                  />
                </Link>
              )}
              <div className="flex flex-col gap-2">
                {post.catName && (
                  <Link
                    to={`/?cat=${post.catSlug}`}
                    className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-700 dark:text-brand-400 w-fit"
                  >
                    {post.catName}
                  </Link>
                )}
                <Link to={`/post/${post.slug}`}>
                  <h2 className="font-serif text-2xl font-bold leading-snug hover:text-brand-700 dark:hover:text-brand-400 transition">{post.title}</h2>
                </Link>
                <p className="text-stone-500 dark:text-stone-400 line-clamp-3">{getText(post.desc)}</p>
                <div className="flex items-center gap-3 text-sm text-stone-400 dark:text-stone-500 mt-1">
                  <span>{post.username}</span>
                  <span>·</span>
                  <span>{moment(post.created_at).fromNow()}</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1"><HeartIcon className="w-3.5 h-3.5" /> {post.likeCount}</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1"><CommentIcon className="w-3.5 h-3.5" /> {post.commentCount}</span>
                </div>
                <Link
                  to={`/post/${post.slug}`}
                  className="text-sm font-medium text-brand-600 dark:text-brand-400 hover:underline w-fit mt-1"
                >
                  Read more →
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}

      {pagination.totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 mt-8">
          <button
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
            className="px-3 py-1.5 text-sm border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 rounded-md disabled:opacity-40"
          >
            ← Prev
          </button>
          <span className="text-sm text-stone-500 dark:text-stone-400">
            Page {pagination.page} of {pagination.totalPages}
          </span>
          <button
            disabled={page >= pagination.totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="px-3 py-1.5 text-sm border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 rounded-md disabled:opacity-40"
          >
            Next →
          </button>
        </div>
      )}
    </div>
  )
}

export default Home
