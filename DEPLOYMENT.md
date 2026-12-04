# Deployment

This site is static: the repository contains the finished HTML, CSS, JavaScript, and assets. Keep the source in GitHub and deploy through Cloudflare Pages so pushes to `main` publish automatically.

Cloudflare Pages is the selected host because this project may later earn revenue. GitHub Pages is free for public repositories, but GitHub states it is not intended as free hosting for an online business or commercial activity. Keep GitHub as the source of truth and let Cloudflare Pages serve the site.

## Before you start

- A GitHub account and this project’s files.
- A Cloudflare account on the Free plan, with `premchandramahato.com.np` added as an active zone.
- Registrar nameservers updated so Cloudflare shows `premchandramahato.com.np` as **Active**.

## Create the repository

1. In GitHub, create or open the repository [`ha-re-ram/NextStep-Kit`](https://github.com/ha-re-ram/NextStep-Kit).
2. Choose **Private** if you want to keep the source code out of public view. Cloudflare Pages can connect to private GitHub repositories.
3. Push the files from this project’s root directory to the `main` branch (`https://github.com/ha-re-ram/NextStep-Kit.git`).

The project uses an All Rights Reserved notice in [LICENSE.md](LICENSE.md). Making the repository public exposes the source files for reading even though the notice does not grant reuse permission.

## Connect Cloudflare Pages to GitHub

1. In Cloudflare, open **Workers & Pages** and select **Create application** or **Create project**.
2. Select **Pages** and connect the GitHub repository `ha-re-ram/NextStep-Kit`.
3. Set the production branch to `main`.
4. Choose **None** for the framework preset, leave the build command blank, and set the build output directory to `.` (repository root).
5. Deploy. Cloudflare assigns a `pages.dev` preview URL for the initial deployment.

## Attach the custom domain and enforce canonical host

After the domain zone is active and the Pages project has deployed:

1. Open the Pages project in Cloudflare and go to **Custom domains**.
2. Add `premchandramahato.com.np` as the primary custom domain.
3. Optional: Add `www.premchandramahato.com.np` as a custom domain if you want visitors typing `www` to reach the site.
4. Confirm the DNS records created by Cloudflare in the same account rather than creating manual CNAME or A records manually.
5. Wait for both the custom domain and HTTPS certificate to show **Active**.
6. If `www.premchandramahato.com.np` is attached, configure a Cloudflare **Redirect Rule** (`301` permanent redirect from `https://www.premchandramahato.com.np/*` to `https://premchandramahato.com.np/${1}`) so search engines and browsers do not split signals across two hosts.
7. Keep **Always Use HTTPS** enabled in Cloudflare SSL/TLS settings so `http://` requests redirect cleanly to `https://`.

## Routing, headers, and redirects

- **Clean URLs:** All public routes use directory `index.html` files (such as `about/index.html` for `/about/`) so both Cloudflare Pages and local HTTP previews resolve links with `200 OK` and match canonical URLs.
- **Legacy `.html` redirects:** [`_redirects`](_redirects) issues `301` redirects from old `.html` URLs (such as `/about.html`) to their trailing-slash equivalents (`/about/`).
- **Security headers:** [`_headers`](_headers) sets `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`, and a strict `Content-Security-Policy` for self-hosted static files.
- **Preview deployment indexing:** Cloudflare `*.pages.dev` preview URLs can appear in search results if linked publicly. Keep preview URLs unlinked externally, or use Cloudflare Access on preview deployments if you want them private.

## Post-deployment verification

After deploying and attaching the domain, verify the live site directly:

1. Check `https://premchandramahato.com.np/`, `/about/`, `/guides/`, `/guides/cv-bullets/`, `/guides/tailor-application/`, `/guides/interview-practice/`, `/privacy/`, `/terms/`, and `/credits/` return `200 OK` without redirect chains.
2. Check `http://premchandramahato.com.np/` and `https://www.premchandramahato.com.np/` (if attached) redirect cleanly to `https://premchandramahato.com.np/`.
3. Check a non-existent nested URL such as `https://premchandramahato.com.np/guides/does-not-exist` returns `404` and still renders styles and navigation from `/styles.css` and `/script.js`.
4. Inspect HTTP response headers (`curl -I https://premchandramahato.com.np/`) to confirm [`_headers`](_headers) rules are active.
5. Check `https://premchandramahato.com.np/robots.txt` and `https://premchandramahato.com.np/sitemap.xml` are reachable and return `200 OK`.
6. Optional operational steps: Verify domain ownership in Google Search Console and Bing Webmaster Tools, then submit `https://premchandramahato.com.np/sitemap.xml`.

## Publish future changes

Edit the files locally, preview with `python3 -m http.server 8000`, commit, and push to `main`. Cloudflare Pages deploys the updated files automatically. Remember to review [the privacy page](privacy/index.html) before adding any analytics, tracking, or forms.

## Official setup references

- [Cloudflare Pages Git integration](https://developers.cloudflare.com/pages/get-started/git-integration/)
- [Cloudflare Pages custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/)
- [Cloudflare Redirect Rules](https://developers.cloudflare.com/rules/url-forwarding/single-redirects/)
- [Cloudflare Pages headers](https://developers.cloudflare.com/pages/configuration/headers/)
- [Cloudflare Pages redirects](https://developers.cloudflare.com/pages/configuration/redirects/)
- [Cloudflare Pages limits](https://developers.cloudflare.com/pages/platform/limits/)
