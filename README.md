# Personal Build Log

A small portfolio + blog. React/Tailwind frontend, FastAPI backend, blog
posts as markdown files. Built to be quick to run now and easy to keep
adding to.

```
portfolio/
├── frontend/     React + Vite + Tailwind
└── backend/      FastAPI, serves blog posts from ./posts/*.md
```

## 1. Run it locally

**Backend** (terminal 1):
```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload       # http://localhost:8000
```
Check it worked: open http://localhost:8000/docs — FastAPI's auto-generated
API explorer.

**Frontend** (terminal 2):
```bash
cd frontend
npm install
npm run dev                     # http://localhost:5173
```

Vite proxies `/api` to `localhost:8000` in dev (see `vite.config.js`), so
the two just work together with no extra config.

## 2. Make it yours

- `frontend/src/data/site.js` — your name, bio, skills, projects. Start here.
- `backend/posts/*.md` — one file per blog post. Filename becomes the URL
  slug's date-sortable prefix; frontmatter at the top sets title/date/tags.

## 3. Deploy to Azure

Two small pieces, deployed separately — this is the part that teaches you
how hosting actually works.

### Frontend → Azure Static Web Apps
Static Web Apps builds and hosts the compiled frontend (`npm run build`
output) on a global CDN, free tier included, and gives you a URL + optional
custom domain.

1. Push this repo to GitHub.
2. In the Azure Portal: **Create a resource → Static Web App**.
3. Connect it to your GitHub repo. Azure adds a GitHub Actions workflow
   automatically. Set:
   - App location: `frontend`
   - Output location: `dist`
4. Add an environment variable/build setting `VITE_API_URL` pointing at
   your backend's URL (step below) once you have it.
5. Every push to your main branch redeploys automatically.

### Backend → Azure App Service
App Service runs the FastAPI app as a persistent web process.

1. In the Azure Portal: **Create a resource → Web App**.
   - Runtime stack: Python 3.12
   - Region: closest to you
2. Set the startup command (Configuration → General settings):
   ```
   uvicorn main:app --host 0.0.0.0 --port 8000
   ```
3. Deploy via the Azure CLI from `backend/`:
   ```bash
   az login
   az webapp up --name <your-app-name> --resource-group <your-rg> --runtime "PYTHON:3.12"
   ```
4. Note the resulting URL (`https://<your-app-name>.azurewebsites.net`) and
   set it as `VITE_API_URL` in the Static Web App's config, then redeploy
   the frontend.
5. In `backend/main.py`, tighten `allow_origins` from `"*"` to your actual
   frontend URL once both are live.

That's a full loop: push code → GitHub Actions builds the frontend →
App Service runs the backend → both talk over HTTPS. Everything after this
is iteration: new blog posts are just new markdown files + a git push, new
projects are new entries in `site.js`, and new features are new routes on
either side.

## Ideas for next iterations
- Move posts from markdown files to a database once you want comments/drafts.
- Add a `/projects/:slug` detail page per project.
- Add an Azure Function for a small AI automation (e.g. auto-summarize a
  post, or a contact-form-to-email bot) — same account, same resource group.
