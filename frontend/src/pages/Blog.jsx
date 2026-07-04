import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getPosts } from '../data/api'

export default function Blog() {
  const [posts, setPosts] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    getPosts()
      .then(setPosts)
      .catch(() => setError('Could not reach the backend. Is it running?'))
  }, [])

  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="font-display text-3xl font-semibold tracking-tight">Build Log</h1>
      <p className="mt-2 text-muted max-w-xl">
        Notes from whatever I'm building, in the order I built it.
      </p>

      {error && (
        <p className="mt-10 text-sm font-mono text-muted border border-line rounded-lg p-4">
          {error} Start it with <code className="text-accent">uvicorn main:app --reload</code> in
          the backend folder.
        </p>
      )}

      {!posts && !error && <p className="mt-10 text-sm text-muted font-mono">Loading entries…</p>}

      {posts && posts.length === 0 && (
        <p className="mt-10 text-sm text-muted font-mono">
          No entries yet. Add a markdown file to backend/posts/.
        </p>
      )}

      <ul className="mt-10 space-y-8">
        {posts?.map((post) => (
          <li key={post.slug} className="border-b border-line pb-8">
            <Link to={`/blog/${post.slug}`} className="group block">
              <div className="flex items-center gap-3 font-mono text-xs text-muted uppercase tracking-wide">
                <time>{post.date}</time>
                {post.tags?.map((t) => (
                  <span key={t} className="px-2 py-0.5 rounded-full bg-accentDim text-accent">
                    {t}
                  </span>
                ))}
              </div>
              <h2 className="mt-2 font-display text-xl font-semibold group-hover:text-accent transition-colors">
                {post.title}
              </h2>
              <p className="mt-1 text-muted text-sm leading-relaxed">{post.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
