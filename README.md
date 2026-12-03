# NextStep Kit

NextStep Kit is a lightweight career-preparation website for CV writing, interview practice, and keeping a job search organized. It is published by Premchandra Mahato at [premchandramahato.com.np](https://premchandramahato.com.np/).

## What is included

- A responsive landing page with a CV checklist, interview-question prompt, and job-application tracker.
- Three practical, original guides for CV bullets, tailoring applications, and preparing interview examples.
- About, privacy, terms, credits, and copyright information pages.
- Search and social metadata, canonical URLs, structured data, a sitemap, and a crawler rules file.
- A static front end built with HTML, CSS, JavaScript, and original SVG artwork. There is no build step or server-side database.

The checklist and tracker use browser local storage on the visitor’s device. They do not create an account or send entries to a NextStep Kit server. See [Privacy](privacy.html) for the current details.

## Preview locally

The site uses root-relative links, so preview it through a local web server rather than opening `index.html` as a `file://` URL.

From the project root, run:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000` in a browser. Stop the server with `Ctrl+C`.

## Publish and update

The recommended setup keeps the source in a private GitHub repository and uses Cloudflare Pages for free static hosting and automatic deploys. See [Deployment](DEPLOYMENT.md) for the steps and the custom-domain setup.

There is no package installation, build command, or environment configuration. To update the live site, edit the relevant files, commit the change, and push it to the configured production branch.

## Project structure

```text
.
├── assets/                 # Original SVG artwork, PNG social card, and favicon
├── guides/                 # Search-friendly editorial guide pages
├── 404.html                # Branded not-found page
├── index.html              # Home page and interactive tools
├── script.js               # Menu, checklist, prompt, and tracker behavior
├── styles.css              # Shared responsive design system
├── about.html              # Purpose and publisher
├── privacy.html            # Current data handling
├── terms.html              # Site terms
├── credits.html            # Attribution and copyright
├── LICENSE.md              # All-rights-reserved notice
├── DEPLOYMENT.md           # GitHub and Cloudflare Pages instructions
├── _headers                # Basic browser security headers for Cloudflare Pages
├── .nojekyll               # Keep Jekyll from processing static files
├── robots.txt              # Crawler access and sitemap location
└── sitemap.xml             # Canonical public pages
```

## Content and ownership

Premchandra Mahato is the site owner and publisher. The guides provide general information, not professional hiring or legal advice. The site does not promise employment results. Reuse of the project materials is governed by [LICENSE.md](LICENSE.md).

Review the privacy and credits pages whenever you add analytics, ads, affiliate links, a contact form, third-party assets, or other services. Update the sitemap when you add or remove public pages.
