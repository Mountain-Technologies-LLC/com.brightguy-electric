# Tech stack

This repo is the `up-north-template` specialised for Bright Guy Electric. The website is data driven: one JSON file defines every page.

- Angular 19 (standalone components, SSR with prerender), Tailwind 3 + DaisyUI 4 (theme from JSON, default `bumblebee`), `@tailwindcss/typography`
- Site data: `data/brightguy-electric.com/brightguy-electric.com.json`, imported at build time by `angular/src/site.ts` (typed by `angular/src/schema.ts`). Routes are generated from `pages[].link` in `app.config.ts`.
- Images/favicons: `data/brightguy-electric.com/images/`, copied to the site root by `angular.json` assets (`*.json` is excluded from the copy).
- Infrastructure: .NET CDK C# in `infrastructure/` (S3 + CloudFront + deployment of `dist/`)
- Root `package.json` wraps the scripts: `npm run start | build | synth | diff | deploy | destroy`

## Commands
```
cd angular && npm ci        # first time
npm run start               # from repo root, http://localhost:4200
npm run build               # from repo root, output in ./dist (prerenders every page)
```

## Gotchas
- In-browser editing (edit menu, inline text editing, EditService) was removed. Content changes are made in the JSON only.
- Section types available: button, contact, grid, image, mainCentered, mainImage, mainSocialAndContact, offer, text (see `schema.ts`).
- The home page and each page need unique GUIDs (`pageId`, `sectionId`).
- The data JSON is compiled into the main bundle, so the initial bundle is slightly over the 512 kB budget (warning only).
- To make a different site from this code, change the path in `angular/src/site.ts` and the asset `input` in `angular/angular.json`.
- `.github/workflows/deploy-to-github-pages.yml` is leftover from the template (runs on every push). It is not part of the AWS deploy. Remove it if GitHub Pages is not wanted.
- The previous hand-written Angular 17 site lives in git history under `website/bge-app` (commit 351efd4 and earlier).
