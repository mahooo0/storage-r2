# storage-r2

Tiny HTTP service. Accepts a file, stores it in **Cloudflare R2**, returns a public URL.

Part of a family of interchangeable storage services that share the same contract.

## Contract

```
GET  /health                    -> { ok: true, backend: "r2" }
POST /upload  (multipart/form-data, field "file")
              -> { key, url, size, contentType }
```

Auth: if `STORAGE_API_KEY` is set, `X-API-Key` header is required.

## One-time R2 setup

1. Cloudflare dashboard → **R2** → create a bucket (e.g. `uploads`).
2. **Settings → Public access** → either enable "R2.dev subdomain" (dev only) *or* attach a custom domain (`cdn.example.com`).
3. **Manage R2 API Tokens** → create a token with **Object Read & Write** on that bucket. Copy access key + secret.
4. Fill `.env`:
   ```
   R2_ACCOUNT_ID=...
   R2_ACCESS_KEY_ID=...
   R2_SECRET_ACCESS_KEY=...
   R2_BUCKET=uploads
   R2_PUBLIC_URL=https://cdn.example.com     # or https://pub-xxxxx.r2.dev
   ```

## Run locally

```bash
npm install
cp .env.example .env  # fill in R2 credentials
npm run dev
curl -F "file=@./photo.jpg" http://localhost:3000/upload
```

## Deploy

Any container host — Contabo VPS, Fly.io, Railway, Render.

```bash
docker build -t storage-r2 .
docker run -p 3000:3000 --env-file .env storage-r2
```
