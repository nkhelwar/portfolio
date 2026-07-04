// Small fetch wrapper for the FastAPI backend.
// In dev, Vite proxies /api -> http://localhost:8000 (see vite.config.js).
// In production, set VITE_API_URL to your deployed backend URL.

const API_BASE = import.meta.env.VITE_API_URL || '/api'

export async function getPosts() {
  const res = await fetch(`${API_BASE}/posts`)
  if (!res.ok) throw new Error('Failed to load posts')
  return res.json()
}

export async function getPost(slug) {
  const res = await fetch(`${API_BASE}/posts/${slug}`)
  if (!res.ok) throw new Error('Failed to load post')
  return res.json()
}
