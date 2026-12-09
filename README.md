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
