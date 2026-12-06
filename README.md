# API Testing Framework

[![API Testing Framework CI](https://github.com/reevemphilip/api-testing-framework/actions/workflows/ci.yml/badge.svg)](https://github.com/reevemphilip/api-testing-framework/actions/workflows/ci.yml)

A hands-on API testing framework built with Playwright and TypeScript. It demonstrates API request testing, response validation, and automated checks in GitHub Actions.

## Tech Stack

- Playwright Test
- TypeScript
- Biome for formatting, linting, and code checks
- GitHub Actions for CI

## Getting Started

### Prerequisites

- Node.js 24
- npm

### Install dependencies

Run `npm ci`.

### Run the tests

Run `npm test`.

### Run the TypeScript check

Run `npm run typecheck`.

### Run formatting and lint checks

Run `npm run check`.

## API Test Coverage

The tests use the JSONPlaceholder API and currently cover:

- `GET /posts` — verifies a list of posts is returned
- `GET /posts/1` — validates a single post response
- `GET /posts/9999` — checks the response for a missing post
- `POST /posts` — validates the created-post response
- `PUT /posts/1` — validates the updated-post response
- `PATCH /posts/1` — validates the partially updated response
- `DELETE /posts/1` — checks the successful delete response
- Post validator — verifies invalid post data is rejected

The write endpoints use JSONPlaceholder's simulated API behavior; changes are not persisted.

## Configuration

The API base URL defaults to `https://jsonplaceholder.typicode.com`.

To use a different base URL, set the `API_BASE_URL` environment variable before running the tests.

## Continuous Integration

GitHub Actions runs on pushes and pull requests targeting `main`. The workflow installs dependencies, runs the Biome check, type-checks the project, and executes the API tests.
