import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import { getPost } from '../data/api'

export default function BlogPost() {
  const { slug } = useParams()
  const [post, setPost] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    setPost(null)
    setError(null)
    getPost(slug)
      .then(setPost)
      .catch(() => setError('Could not load this entry.'))
  }, [slug])

  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      <Link to="/blog" className="font-mono text-xs uppercase tracking-wide text-muted hover:text-accent">
        ← Back to log
      </Link>

      {error && <p className="mt-10 text-sm text-muted font-mono">{error}</p>}
      {!post && !error && <p className="mt-10 text-sm text-muted font-mono">Loading…</p>}

      {post && (
        <article className="mt-8">
          <div className="flex items-center gap-3 font-mono text-xs text-muted uppercase tracking-wide">
            <time>{post.date}</time>
            {post.tags?.map((t) => (
              <span key={t} className="px-2 py-0.5 rounded-full bg-accentDim text-accent">
                {t}
              </span>
            ))}
          </div>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight">
            {post.title}
          </h1>
          <div className="prose prose-neutral mt-8 max-w-none prose-headings:font-display prose-a:text-accent">
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </div>
        </article>
      )}
    </main>
  )
}
