# NextStep Kit

NextStep Kit is a lightweight career-preparation website for CV writing, interview practice, and keeping a job search organized. It is published by Premchandra Mahato at [premchandramahato.com.np](https://premchandramahato.com.np/).

## What is included

- A responsive home page with a CV readiness checklist, interview-question prompt cycler, and browser-based job-application tracker.
- A guides index and three original guides for writing CV bullets, tailoring applications, and preparing interview stories.
- About, privacy, terms, credits, and branded 404 pages served through clean trailing-slash URLs.
- Page-specific metadata, Open Graph and Twitter social cards, canonical URLs, JSON-LD structured data, an XML sitemap, and `robots.txt`.
- A static front end built with HTML, CSS, JavaScript, and original SVG artwork, with no build step, external font requests, or server-side database.

The checklist and application tracker save entries in `localStorage` on the visitor’s device. They do not create an account or send entries to a server. See [the privacy page](privacy/index.html) for the current details.

## Preview locally

The site uses root-relative links and directory index pages, so preview it through a local web server rather than opening `index.html` as a `file://` URL.

From the project root, run:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000` in a browser. Stop the server with `Ctrl+C`.

## Publish and update

The recommended setup keeps the source in a private GitHub repository and deploys through Cloudflare Pages. See [the deployment guide](DEPLOYMENT.md) for repository setup, custom-domain binding, canonical `www` redirect configuration, and post-deploy verification steps.

There is no package installation, build command, or environment configuration. To update the live site, edit the relevant files, commit the change, and push to `main`.

## Project structure

```text
.
├── assets/                          # Original SVG artwork, PNG social card, and favicon
├── about/index.html                 # Purpose and publisher (/about/)
├── credits/index.html               # Attribution and copyright (/credits/)
├── guides/
│   ├── index.html                   # Guides hub (/guides/)
│   ├── cv-bullets/index.html        # CV bullet guide (/guides/cv-bullets/)
│   ├── interview-practice/index.html# Interview story guide (/guides/interview-practice/)
│   └── tailor-application/index.html# Application tailoring guide (/guides/tailor-application/)
├── privacy/index.html               # Current data handling (/privacy/)
├── terms/index.html                 # Site terms (/terms/)
├── 404.html                         # Branded not-found page (noindex)
├── index.html                       # Home page and interactive tools (/)
├── script.js                        # Menu, checklist, prompt deck, and tracker behavior
├── styles.css                       # Shared responsive design system
├── _headers                         # Security and CSP headers for Cloudflare Pages
├── _redirects                       # Legacy .html to clean trailing-slash 301 redirects
├── .gitignore                       # OS, editor, and temporary file exclusions
├── .nojekyll                        # Prevent Jekyll processing on static hosts
├── robots.txt                       # Crawler access and sitemap declaration
├── sitemap.xml                      # Canonical public URLs
├── LICENSE.md                       # All-rights-reserved copyright notice
├── DEPLOYMENT.md                    # GitHub and Cloudflare Pages deployment guide
└── README.md                        # Project overview and maintenance notes
```

## Maintenance and content guidelines

- **Ownership and legal notice:** Premchandra Mahato is the site owner and publisher. The guides provide general information, not professional hiring or legal advice, and do not guarantee employment results. Reuse is governed by [LICENSE.md](LICENSE.md).
- **Privacy and third-party changes:** Review [the privacy page](privacy/index.html) and [the credits page](credits/index.html) before adding analytics, ads, affiliate links, contact forms, or third-party assets. Update the `Content-Security-Policy` in [`_headers`](_headers) if external scripts, fonts, or endpoints are ever introduced.
- **SEO and routing:** Keep [`sitemap.xml`](sitemap.xml), `<link rel="canonical">`, `og:url`, and internal links aligned to clean trailing-slash URLs (`https://premchandramahato.com.np/.../`). Update [`_redirects`](_redirects) if any public route moves or is renamed.
