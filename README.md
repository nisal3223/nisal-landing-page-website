# Digital Nisal consultation landing page

A dark-and-gold, mobile-first Next.js 14 App Router project with TypeScript, Tailwind CSS 3, and Plus Jakarta Sans through `next/font`. Promotes a free 10-day marketing plan. Includes the consultation landing page, accessible validated booking form, and `/thank-you` page with a responsive 16:9 Vimeo area and direct WhatsApp contact at +977 9813222578.

## Run locally

Requires Node.js 18.17 or newer and npm.

```sh
npm install
cp .env.example .env.local
npm run dev
```

On PowerShell, copy the environment file with `Copy-Item .env.example .env.local`.
Open http://localhost:3000. The shared full-width header uses the original supplied `public/logo.png` on a warm gold background for readable contrast.

## Connect the form and video

Edit `.env.local`:

```dotenv
NEXT_PUBLIC_SITE_URL=https://your-production-domain.com
NEXT_PUBLIC_FORMSPREE_ID=maeobgvv
NEXT_PUBLIC_VIMEO_URL=https://vimeo.com/123456789
```

- The form is connected to `https://formspree.io/f/maeobgvv` using the existing React submit handler and JSON AJAX. This public form ID is the default in `lib/config.ts`, so it works on deployment without an extra environment setting. `NEXT_PUBLIC_FORMSPREE_ID` can override it; use only the ID after `/f/`. Confirm recipient email and any allowed-domain restrictions in Formspree.
- Add a Vimeo video URL as `NEXT_PUBLIC_VIMEO_URL`. Standard links, unlisted links such as `https://vimeo.com/123456789/abcdef1234`, and player links such as `https://player.vimeo.com/video/123456789?h=abcdef1234` are supported. Ensure the video's privacy settings allow embedding on your domain. Autoplay is disabled. Missing or invalid URLs show the welcome video placeholder.
- Set `NEXT_PUBLIC_SITE_URL` to the full production origin including `https://` so canonical and social image URLs are correct. Local development defaults to `http://localhost:3000`.
- Restart development after changing environment variables. `NEXT_PUBLIC_*` values are embedded at build time: rebuild/redeploy production after changes. These are public identifiers, not secret credentials.

With an explicitly empty Formspree ID, the form displays a **Book on WhatsApp** alternative and explains that online booking is being set up. A valid submission shows a helpful unavailable message; it sends nothing and never claims success. The WhatsApp link opens a draft that the visitor must send. Invalid entries produce inline errors and focus the first invalid field. Formspree requests use JSON and redirect only after an HTTP success response. Failed or timed-out requests retain form values and allow retry. The hidden honeypot is passed to Formspree as `_gotcha`; a populated honeypot is blocked locally.

## Production checks

```sh
npm run typecheck
npm run build
npm start
```

Check both routes at 320, 375, 390, and 430 pixels wide. Confirm keyboard focus, invalid inputs, missing-form configuration, and the optional-video placeholder. After configuring a real Formspree endpoint, perform one authorized end-to-end submission and check delivery in Formspree.

## Deploy on Vercel

1. Push this folder to your Git repository.
2. In Vercel, choose **Add New → Project** and import this repository. The included `vercel.json` selects **Other** (`framework: null`), runs `npm run build`, and serves the static `out` folder. Ensure Root Directory points to the folder containing this package.json and vercel.json.
3. Add the three environment variables above in project settings. Use your Vercel domain or connected custom domain for `NEXT_PUBLIC_SITE_URL`.
4. Deploy. If the production URL was assigned during the first deployment, update `NEXT_PUBLIC_SITE_URL` and redeploy.
5. Confirm the landing page, a real successful form submission, `/thank-you`, Vimeo playback, and the WhatsApp link on the deployed domain.

The tracked `vercel.json` explicitly configures static hosting and clean URLs, so `/thank-you` serves `thank-you.html`. The build exports static files to `out/`; Vercel serves these without a Next.js server. All form submissions go directly from the browser to Formspree. `/thank-you` sets `noindex, nofollow`. The site has no invented testimonials or scarcity.

### Screenshot deployment error

The supplied screenshot shows `vinext` build output being handled by Vercel's Next.js preset, then failing with `NEXT_NO_ROUTES_MANIFEST`. This local project uses `next build`, not Vinext, and has only the landing page and thank-you page. Deploy this folder/repository rather than the separate Vinext project shown in the screenshot. The explicit static configuration prevents Vercel from expecting a Next.js server manifest for this export. The existing remote deployment has not been modified or verified.

Vercel configuration reference: https://vercel.com/docs/project-configuration/vercel-json

The requested Next.js 14 major version is retained at its latest available patch, 14.2.35. npm audit reports framework security advisories with no available Next.js 14 fix. The production output is static to avoid deploying the affected Next.js server runtime. Use the development server only locally, and upgrade to a supported patched major before adding server functionality. PostCSS is overridden to a patched version.
