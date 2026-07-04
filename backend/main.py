"""
Minimal FastAPI backend for the blog section.

Posts are plain markdown files in ./posts, each with a small YAML-ish
frontmatter block at the top. No database needed for now -- add one later
(e.g. Postgres on Azure) once you outgrow files.
"""

from pathlib import Path

import frontmatter
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

POSTS_DIR = Path(__file__).parent / "posts"

app = FastAPI(title="Portfolio API")

# Loosen this to your real domain(s) once deployed.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


def load_post(path: Path) -> dict:
    post = frontmatter.load(path)
    return {
        "slug": path.stem,
        "title": post.get("title", path.stem),
        "date": post.get("date", ""),
        "summary": post.get("summary", ""),
        "tags": post.get("tags", []),
        "content": post.content,
    }


@app.get("/api/posts")
def list_posts():
    posts = [load_post(p) for p in sorted(POSTS_DIR.glob("*.md"), reverse=True)]
    # newest first, based on filename date prefix (e.g. 2026-07-01-title.md)
    return posts


@app.get("/api/posts/{slug}")
def get_post(slug: str):
    path = POSTS_DIR / f"{slug}.md"
    if not path.exists():
        raise HTTPException(status_code=404, detail="Post not found")
    return load_post(path)


@app.get("/api/health")
def health():
    return {"status": "ok"}
