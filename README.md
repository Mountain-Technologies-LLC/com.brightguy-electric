# com.brightguy-electric
*Currently hosted at https://brightguy-electric.com/

Built from the [up-north-template](https://github.com/Mountain-Technologies-LLC/up-north-template): an Angular website driven by one JSON file, deployed to AWS with a .NET CDK stack.

## Just Good Enough Website Service
Mountain Technologies LLC is offering it's "Just Good Enough Website Service Contract" which includes:
- Website Hosting on Amazon Web Services
- Access to Website Code

and guarantees:
- A Yearly Price Good For 5 Years
- All Website Code is Open Source (MIT License)
- Satisfaction Guaranteed, Or Your Money Back

Please reach out for questions and current pricing.

## Editing the website
- Content (pages, text, phone, email, image paths): `data/brightguy-electric.com/brightguy-electric.com.json`
- Images: `data/brightguy-electric.com/images/` (served from the site root as `/images/...`)
- Code: `angular/`
- AWS infrastructure: `infrastructure/`

## Commands
- Run locally: `npm run start`
- Build: `npm run build` (output in `dist/`)
- Deploy to AWS: see [infrastructure README.md](./infrastructure/README.md), then
  `npm run diff -- --context name=brightguy-electric.com` and `npm run deploy -- --context name=brightguy-electric.com`

The existing production site was created by hand (S3 website bucket + CloudFront + Route 53). Check `.kiro/steering/deployment.md` before running a CDK deploy against it.
