# Deployment and AWS infrastructure

Verified read-only against AWS account `142892152840` on 2026-12-09. Nothing here is managed by IaC in this repo; it appears to have been created by hand. There is no CI/CD config in the repo, so deploys are manual.

## Architecture
```
Route 53 zone Z028222718CME6IRGI8RM (brightguy-electric.com)
  A     brightguy-electric.com      -> CloudFront d3juvfz0gnikpv.cloudfront.net
  A     www.brightguy-electric.com  -> alias to the apex
  CNAME _<hash> records (ACM DNS validation, keep them)
CloudFront E12OK0CP5COWMH
  aliases: brightguy-electric.com, www.brightguy-electric.com
  cert: ACM us-east-1 c4fe670a-2bae-401a-80cc-6848fe8c9dc6
  origin: brightguy-electric.com.s3-website-us-east-1.amazonaws.com (S3 website endpoint)
  HTTP/2, PriceClass_All, no custom error responses, no default root object
S3 brightguy-electric.com        website hosting, index and error doc = index.html (690 objects, ~1.1 GB)
S3 www.brightguy-electric.com    empty, redirects all requests to brightguy-electric.com
S3 brightguyelectric             older site copy (39 objects, not in the DNS path)
```
The same account hosts other sites (mountaintechnologiesllc.com, 2dau.com, yytt.media). Do not touch their distributions or buckets.

## Deploy procedure (manual, inferred; not automated)
1. `npm run build` from the repo root (output in `dist/browser`).
2. Back up the bucket first. A `BU-YYYYMMDD/` prefix (for example `BU-20250119/`) is the existing convention.
3. Copy `dist/browser` to the root of the `brightguy-electric.com` bucket and invalidate CloudFront distribution `E12OK0CP5COWMH` (`/*`). The user runs the upload; Kiro Crew blocks agent uploads to S3.
4. The repo also holds a CDK stack (`infrastructure/`). The live resources were NOT created by it, so do not `cdk deploy` against the live domain without importing or planning for conflicts.

The root `index.html` is the prerendered home page, and `index.csr.html` is the client-only fallback. The bucket error document is `index.html`, so unknown URLs return the home page.

## Ask before
Any write to S3, CloudFront, Route 53 or ACM, and any deletion. The bucket is 1.1 GB, far more than the app's output, so inspect `BU-20250119/` and `images/` before cleaning up. The user runs uploads themselves.
