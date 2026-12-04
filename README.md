# NextStep Kit

NextStep Kit is a lightweight career-preparation website for CV preparation, interview practice, and job-application tracking. It is published by Premchandra Mahato at [nextstepkit.premchandramahato.com.np](https://nextstepkit.premchandramahato.com.np/).

## Features

- **CV readiness check:** Six-item pre-send checklist with live progress indicator and reset control.
- **CV bullet builder:** Interactive `Action verb + task + outcome` formatter with quick-pick action verbs and one-click copy.
- **Interview practice:** Twelve categorised prompts (`All`, `Problem-solving`, `Teamwork`, `Growth`), non-repeating shuffle deck, two-minute speaking timer, and a collapsible STAR scratchpad.
- **Application tracker:** Add opportunities with status and follow-up notes, filter by status with live counts, copy the filtered list, and clear completed items.
- **Editorial guides & info pages:** Guides hub and three practical guides ([CV bullets](guides/cv-bullets/index.html), [application tailoring](guides/tailor-application/index.html), and [interview stories](guides/interview-practice/index.html)), plus [About](about/index.html), [Privacy](privacy/index.html), [Terms](terms/index.html), [Credits](credits/index.html), and a `404` page.
- **Static & private by design:** Built with vanilla HTML, CSS, JavaScript, and original SVG artwork—no build step, external fonts, analytics, or backend database. Checklist items, STAR notes, and tracked applications stay in `localStorage` on the visitor’s device.

## Preview locally

The site uses root-relative paths and directory index pages, so serve it over HTTP rather than opening `index.html` directly via `file://`.

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000` in your browser and press `Ctrl+C` to stop the server.

## Project structure

```text
.
├── assets/                          # Favicon, hero illustration, and social preview image
├── about/index.html                 # Site overview and publisher (/about/)
├── credits/index.html               # Attribution and copyright (/credits/)
├── guides/
│   ├── index.html                   # Guides index (/guides/)
│   ├── cv-bullets/index.html        # CV bullet guide (/guides/cv-bullets/)
│   ├── interview-practice/index.html# Interview story guide (/guides/interview-practice/)
│   └── tailor-application/index.html# Application tailoring guide (/guides/tailor-application/)
├── privacy/index.html               # Browser storage and privacy notice (/privacy/)
├── terms/index.html                 # Terms of use (/terms/)
├── 404.html                         # Custom not-found page (noindex)
├── index.html                       # Home page and interactive toolkit (/)
├── script.js                        # Navigation, tools, timer, and localStorage state
├── styles.css                       # Responsive layout and accessible color system
├── _headers                         # Security and Content-Security-Policy headers
├── _redirects                       # 301 redirects from legacy .html routes
├── robots.txt                       # Crawler directives and sitemap reference
├── sitemap.xml                      # Canonical public URLs
├── LICENSE.md                       # All-rights-reserved license notice
└── README.md                        # Project documentation
```

## Ownership and maintenance

Premchandra Mahato owns and publishes this project. Content is general career information and does not constitute hiring or legal advice. Reuse is governed by [LICENSE.md](LICENSE.md).

When adding or removing public routes, update [`sitemap.xml`](sitemap.xml) and [`_redirects`](_redirects) as needed, and review [the privacy page](privacy/index.html) before introducing any third-party services or external assets.
