# Nourish — living-doubt

The website of Nourish, a sauna and ice-bath business. The client is Living Doubt (contact:
Max Rettich). The site has the 75-minute session, the FAQ, the house rules, the packs, the
memberships, the gift cards and the opening hours (07:00 to 23:00). Booking and payment go
through an external service, which gives the door code after a booking. One Next.js app on
Vercel (project `living-doubt`, team `kodominio`), with no database.

BAXTER runs the work from outside the repo: its ticket run plans, builds, checks and opens each
pull request, and its client folder for living-doubt holds the brief, the environments and the
setup notes. A ticket is a Linear key of the team `JAM` (Linear project `living-doubt`). This
file is identity and routing only.

## Release

`ci.yml` runs the secrets scan, the workflow lint and the checks (typecheck, lint, tests) on each
push to `main` and on each pull request that is ready. Its job `release` keeps the release-please
pull request open on `main`, with `release-please-config.json` and `.release-please-manifest.json`
of this repo. The tags are `v*`.
