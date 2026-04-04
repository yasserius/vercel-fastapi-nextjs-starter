# Deploy a Python FastAPI + Next.js App to Vercel

## Step 1: Init a Next.js Project

```bash
npx create-next-app@latest my-app
cd my-app
```

---

## Step 2: Install FastAPI Dependencies Locally

```bash
pip install fastapi uvicorn mangum
```

---

## Step 3: Create the API Directory

Create this file: `api/index.py`

```python
from fastapi import FastAPI
from mangum import Mangum

app = FastAPI()

@app.get("/api/hello")
def hello_world():
    return {"message": "Hello from FastAPI backend!"}

handler = Mangum(app, lifespan="off")
```

Create this file: `api/requirements.txt`

```
fastapi
uvicorn
mangum
```

> Note: Vercel reads `requirements.txt` from the `api/` folder automatically for Python serverless functions.

---

## Step 4: Next.js Config

Edit `next.config.js` to proxy API calls to FastAPI during development:

```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "http://127.0.0.1:8000/api/:path*", // FastAPI local server
      },
    ];
  },
};

module.exports = nextConfig;
```

> This only applies in local dev. On Vercel, requests go directly to the serverless function.

---

## Step 5: vercel.json

Create `vercel.json` in the root of your project:

```json
{
  "rewrites": [
    { "source": "/api/(.*)", "destination": "/api/index.py" }
  ]
}
```

This tells Vercel to route all `/api/*` requests to your FastAPI app.

---

## Step 6: Run Locally

You need two terminals:

**Terminal 1 — Next.js:**
```bash
npm run dev
```

**Terminal 2 — FastAPI:**
```bash
uvicorn api.index:app --reload --port 8000
```

Now open `http://localhost:3000` for the frontend and test `http://localhost:3000/api/hello` — it will proxy to FastAPI.

---

## Step 7: Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Follow the prompts. Vercel auto-detects Next.js and treats `api/index.py` as a Python serverless function.

After deploy, your app is live at the URL Vercel gives you. The `/api/*` routes hit FastAPI, everything else is Next.js.

---

## File Structure Summary

```
my-app/
├── api/
│   ├── index.py          # FastAPI app
│   └── requirements.txt  # Python deps
├── app/                  # Next.js pages (or pages/)
├── next.config.js        # Proxy config for local dev
├── vercel.json           # Vercel routing rules
└── package.json
```
