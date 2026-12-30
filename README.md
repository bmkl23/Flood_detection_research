# Flood Risk Experiment - data collection site (React + Vite)

Photos: `npm run dev` first downloads flood photos from Wikimedia Commons into `public/photos` (see `scripts/photos.mjs`). Keep the credit line; the licences ask for it.
Run `npm run photos` to see which downloads succeed. You can also put your own HD files in `public/photos` as hero.jpg, auth.jpg, banner.jpg, done.jpg.

## Run
    npm install
    npm run dev        # open http://localhost:5173

## Flow
Register / log in -> rate every action in each scenario -> send feedback.

## Check against the real API
`GET /scenarios` matches a real response. The login response is still assumed
(`access_token` or `token`); check it in `src/api.js`.
The rating scale (1-10) is set at the top of `src/Experiment.jsx`.

## Deploy
The dev server proxies `/api` to API Gateway. A static host needs the same rule,
or set `VITE_API_BASE` to the full API URL (requires CORS enabled on the API).

Netlify (`public/_redirects`):

    /api/*  https://5ycnd71120.execute-api.ap-south-1.amazonaws.com/dev/:splat  200

Vercel (`vercel.json`):

    {"rewrites":[{"source":"/api/:path*","destination":"https://5ycnd71120.execute-api.ap-south-1.amazonaws.com/dev/:path*"}]}
