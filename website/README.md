# PurezaWala website

The public website for PurezaWala. React, TypeScript, Vite and Tailwind CSS, pre-rendered to static HTML.
It works on its own: the Python AI application in `../app` does not need to be running or deployed.

## Run it locally

Needs Node.js 22.

```bash
cd website
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check, build and pre-render into dist/
npm run preview    # serve the build
```

## Deploy to Vercel

1. Push this repository to GitHub.
2. In Vercel choose **Add New > Project** and import the repository.
3. Set **Root Directory** to `website`. This is the one setting that matters; the rest is read from `vercel.json`.
4. Add environment variables if you have them (below) and deploy.

Link previews, canonical links and the sitemap use your production domain automatically.

| Variable | What it does | When empty |
| --- | --- | --- |
| `VITE_CONTACT_ENDPOINT` | Address that receives demo requests as JSON, such as a Formspree form URL | The form validates, then says it is not connected. Nothing is sent |
| `VITE_CONTACT_EMAIL` | Public contact address | A placeholder is shown |
| `VITE_SITE_URL` | Overrides the detected domain, for a custom domain | Vercel's production domain is used |
| `VITE_API_URL` | Address of the AI backend | The demo page runs on the recorded session only |

`VITE_` variables are compiled into public JavaScript. Never put a secret in one. Redeploy after changing them.

### Connect the contact form

Create a form at [Formspree](https://formspree.io) (or any service that accepts a JSON `POST`), then set
`VITE_CONTACT_ENDPOINT` to its URL. Fields sent: `name`, `email`, `organization`, `industry`, `message`.

## Where the demo data comes from

`src/data/session.json` was produced by running the unmodified detector over a ten-second test clip:

```bash
# from the repository root, with requirements.txt installed and both model files in place
python website/scripts/record_session.py uploads/current_video.mp4 --work .session-tmp
```

Boxes, confidences, worker numbers, counters and log entries are all the detector's own output. The images in
`public/footage` are frames and evidence screenshots from that run and from earlier saved sessions. The footage itself
is AI-generated, and the site says so. If you replace the clip, also replace `session.mp4`, `poster.webp` and the
`evidence-*.webp` files, named as the script writes them in the JSON.

## Connecting live AI

Vercel hosts the website only. YOLO, PyTorch and OpenCV are too large and too slow for its serverless functions, so live
analysis needs the Python app on its own server.

**Try it locally**

```bash
run_app.bat                        # Python app on port 8000
# website/.env.local
VITE_API_URL=/                     # the dev server forwards /api and /evidence to port 8000
```

**Host it.** Use a container host with at least 4 GB of memory (Render, Railway, Fly.io) or, for live speed, one with a
GPU. On a laptop processor we measured about one second per analysed frame.

1. Upload `models/ppe_best.pt` to the server. It is not in Git.
2. Set `ADMIN_USERNAME`, `ADMIN_PASSWORD` and a random `SECRET_KEY`. Do not keep the example values.
3. Start it with the website's address allowed:
   `ALLOWED_ORIGINS=https://your-site.vercel.app uvicorn deploy.website_api:app --host 0.0.0.0 --port 8000`
4. Set `VITE_API_URL` in Vercel to the server's `https://` address and redeploy.

**Before making that server public, know that:**

- `/api/*` and `/evidence/*` in the current app have no login. Anyone with the address can read the log and screenshots.
- There is one shared session. Two visitors would see and interrupt each other's analysis.
- Uploads are not limited in size.

That is fine for a private demonstration. It needs per-user sessions and authentication before strangers use it.

## Editing

- Names, links, page titles and descriptions: `src/site.ts`
- Industries: `src/data/industries.ts`
- "Working now" and "Not built yet": `src/pages/Product.tsx`. Keep these in step with the Python code
- Colours and type: `src/index.css`
- Share image: `public/og.png` (1200 x 630)

Photographs are from Unsplash under the Unsplash License, credited on the About page.
