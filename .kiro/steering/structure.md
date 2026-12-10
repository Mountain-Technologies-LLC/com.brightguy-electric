# Repository structure and conventions

```
README.md, LICENSE, package.json   root scripts wrap angular/ and infrastructure/
angular/                           Angular 19 app
  src/site.ts                      imports the site JSON
  src/schema.ts                    TypeScript types for the JSON
  src/app/components/              header (navbar), page, sections/* (one component per section type)
  angular.json                     assets: public/ and data/brightguy-electric.com/ (minus json)
data/
  brightguy-electric.com/
    brightguy-electric.com.json    ALL website content (pages, text, phone, email)
    images/                        logo, favicons, bge/services/<project>/<n>.jpeg (+ _sm thumbs)
  schema/blank.json, demo.com.json starter examples
  demo.com/                        template demo site
infrastructure/                    .NET CDK (Program.cs takes --context name=<domain>)
.kiro/steering/                    this documentation
```

## Conventions
- Change content in the JSON, not in components. Add a new section type only when no existing one fits (component + `schema.ts` + `sections.component.html`).
- Image paths in JSON are relative to the site root, for example `images/bge/services/Safety_Upgrades/1.jpeg` and a `_sm.jpeg` thumbnail for lists.
- Contact details appear in three places in the JSON: top-level `email`/`phoneNumber`/`phoneTel`, and the contact section on the Contact page.
- Commit messages are short and imperative.
