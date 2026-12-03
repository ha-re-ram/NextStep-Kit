# Deployment

This site is static: the repository contains the finished HTML, CSS, JavaScript, and assets. You can keep the source in GitHub and deploy it through Cloudflare Pages. That keeps site edits versioned in GitHub and makes pushes to the production branch publish automatically.

Cloudflare Pages is the selected host because this project may later earn revenue. GitHub Pages is free for public repositories, but GitHub says it is not intended as free hosting for an online business or a website primarily directed at commercial transactions. Keep GitHub as the source of truth and let Cloudflare Pages serve the site.

## Before you start

- A GitHub account and this project’s files.
- A Cloudflare account on the Free plan, with `premchandramahato.com.np` added as a zone.
- The registrar’s nameserver update completed so Cloudflare shows the domain as **Active**.

## Create the repository

1. In GitHub, create a repository named `nextstep-kit`.
2. Choose **Private** if you want to keep the source code out of public view. Cloudflare Pages can connect to private GitHub repositories. Choose **Public** only if you want the source itself to be public.
3. Add the files from this project to the repository’s root and push them to the `main` branch.

The site uses an All Rights Reserved notice. Making a repository public would make its source readable and downloadable, even though the license does not grant reuse permission.

## Connect Cloudflare Pages to GitHub

1. In Cloudflare, open **Workers & Pages** and choose **Create application** or **Create project**.
2. Choose **Pages** and connect the GitHub repository `nextstep-kit`.
3. Set the production branch to `main`.
4. Choose **None** for a framework preset. Leave the build command blank and set the build output directory to `.` (the repository root).
5. Deploy. Cloudflare will provide a temporary `pages.dev` address for the first preview.

The site has no package installation or compilation step. Its top-level `index.html` is the entry page.

## Attach the custom domain

After Cloudflare has activated the domain’s nameservers and the Pages project has deployed:

1. Open the Pages project in Cloudflare and go to **Custom domains**.
2. Choose **Set up a domain** and add `premchandramahato.com.np`.
3. Add `www.premchandramahato.com.np` as a second custom domain if you want the `www` address to work too.
4. If the domain is already an active zone in the same Cloudflare account, Cloudflare can create the Pages DNS record when you confirm the custom domain. Follow the dashboard prompts and avoid adding guessed records manually.
5. Wait for the custom domain and HTTPS certificate to show as active. Then open both the root and `www` addresses and check the pages and browser-based tools.

Cloudflare Pages requires an apex domain to be a zone on the same Cloudflare account. The custom-domain flow is important; manually pointing DNS at a Pages project without attaching the domain in Pages will not complete setup.

## Publish future changes

Edit the files, commit and push to `main`. Cloudflare Pages will build and publish the new version. Check the deployment status and visit the live page after each update.

## DNS and site notes

- Cloudflare manages DNS; GitHub stores the source; Cloudflare Pages serves the site.
- The checklist and job tracker store entries in each visitor’s browser only. There is no server-side database.
- Do not add analytics, advertising tags, affiliate tracking, or a contact form without reviewing `privacy.html` and updating the privacy disclosure first.
- Cloudflare Pages’ free tier currently includes static asset hosting and Git-connected deploys, subject to the service’s published limits. Review the official limits before the site grows substantially.

## Official setup references

- [Cloudflare Pages Git integration](https://developers.cloudflare.com/pages/get-started/git-integration/)
- [Cloudflare Pages custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/)
- [Cloudflare Pages limits](https://developers.cloudflare.com/pages/platform/limits/)
- [Cloudflare DNS setup](https://developers.cloudflare.com/dns/get-started/)
- [GitHub Pages usage limits and intended use](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
