# Deploying to AWS Amplify

This repository is a Next.js (App Router) project. Below are steps and notes to deploy it to AWS Amplify Hosting.

## Recommended approach

1. In the Amplify Console, choose "Host web app" and connect your Git repository (GitHub/GitLab/Bitbucket/AWS CodeCommit).
2. Amplify should detect the framework. If not, choose Next.js.
3. Use the default build settings. This repo includes `amplify.yml` which runs `npm ci` and `npm run build`.

## Notes on SSR

- This app uses Next.js App Router and server components. For full SSR support on Amplify, enable Amplify's Next.js SSR/Edge support in the Console (Amplify provides an SSR runtime for Next apps).
- The `amplify.yml` in the repo outputs the `.next` artifact which Amplify uses for SSR deployments.

## Local build / test

Before pushing, verify locally:

```powershell
npm ci
npm run build
npm run start
```

Open http://localhost:3000 to confirm the app runs.

## Environment variables

If your app requires environment variables (for example API URLs, keys), add them in the Amplify Console under App settings → Environment variables.

## Alternatives

- If you prefer a static deployment (no SSR), you can convert to `next export` and serve the `out` directory, but App Router features may not work.
- For low-latency real-time updates, consider deploying a small API or WebSocket service (Lambda/Api Gateway) and use it alongside Amplify Hosting.

If you want, I can also:
- Add an `/api/admin` proxy route in this repo so admin updates can trigger cache invalidation via Next revalidation APIs.
- Create a CI check to run `npm run build` automatically before push.
