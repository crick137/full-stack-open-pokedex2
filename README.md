# Full Stack open CI/CD

This repository is used for the CI/CD module of the Full stack open course

Fork the repository to complete course exercises

## Commands

Start by running `npm install` inside the project folder

`npm start` to run the webpack dev server
`npm test` to run tests
`npm run eslint` to run eslint
`npm run build` to make a production build
`npm run start-prod` to run your production build

## CI/CD

The repository uses GitHub Actions (see `.github/workflows/pipeline.yml`). Every push to `main` and every pull request runs linting, build, unit tests and Playwright end-to-end tests.

The pipeline has separate jobs for linting, building, testing and end-to-end tests. On pushes to `main` it also deploys the app and creates a version tag (patch bump) — see `.github/workflows/pipeline.yml` (`deploy` and `tag_release` jobs). A commit message containing `#skip` skips deployment and tagging. Pull requests run the checks but never deploy.

Workflows are split into separate files: `hello.yml` (a simple hello world workflow), `pipeline.yml` (the full deployment pipeline) and `healthcheck.yml` (a periodic health check of the deployed app).

The `main` branch is protected by the "Protect main branch" ruleset: changes must go through a pull request and the lint, build, test and e2e checks must pass.

### Deployment status

Deployment is currently disabled: no `FLY_API_TOKEN` secret is set, so the `deploy` job is skipped. Fly.io and Render both require a verified payment card, so the app has never been deployed to a public URL.

### Health check

`.github/workflows/healthcheck.yml` checks the deployed app with `jtalk/url-health-check-action`. It only runs manually (`workflow_dispatch`) and is unverified: there is no deployed app to check yet. Once a deployment URL exists, add a schedule (at most once per 24 hours) and verify the check.

### Notifications

The pipeline sends a Discord notification when it finishes (success or failure) via the `notify` job in `pipeline.yml`, using the `DISCORD_WEBHOOK` repository secret. On success it sends a short confirmation; on failure it sends a more detailed message listing the result of each job. The webhook URL is never committed to the repository.
