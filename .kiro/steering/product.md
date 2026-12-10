# Product

Bright Guy Electric: marketing website for a residential electrical contractor. Built and hosted by Mountain Technologies LLC under its "Just Good Enough Website Service" (AWS hosting, open-source MIT code, yearly price fixed for 5 years).

- Live site: https://brightguy-electric.com (www redirects to the apex)
- Tagline: "Unquestionable safety and precision. License #807390"
- Contact (updated Dec 2026): (763) 228-0673, seantyson@brightguyelectric.com, Facebook Bright-Guy-Electric
- Footer credit: Mountain Technologies LLC, MIT License page at `/license`

## Pages (from `data/brightguy-electric.com/brightguy-electric.com.json`)
Home, Company, Contact, Lighting, New Circuits (EV Chargers, Hot Tub and Pool, Backup Generator Systems, Auxiliary Building Power, In-Floor Heat, Underground and Trenching, and others), Safety Upgrades, Service Upgrades and Panel Changes, New Construction and Remodeling, Bath Fans, Speakers, Leviton Product Line, License, Sign In. 18 routes are prerendered.

`/sign-in` is a placeholder with no backend.

## History
The repo originally held a hand-written 8-page Angular 17 site (Sept 2024). A January 2025 build with many more pages was deployed from the `up-north-template` repo and the source was never merged here. This repo now contains that template-based site, using the JSON from `up-north-template/data/schema/bge.json` and images recovered from the S3 bucket `brightguy-electric.com` (`images/bge/`).
