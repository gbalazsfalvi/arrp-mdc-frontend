# ARRP MDC — frontend

Angular **mobile data computer (MDC)** for the law-enforcement factions of **American Reality Roleplay (ARRP)**, a Hungarian GTA V roleplay community on FiveM with more than 50,000 registered players. A hobby project I have developed since August 2023.

In-game officers use it to keep case files protected by secret access codes, record interventions and trainings, track duty, and look up people and vehicles. The REST API is provided by [arrp-mdc-backend](https://github.com/gbalazsfalvi/arrp-mdc-backend).

## Highlights

- **Pages**: home, case files (create, modify, change secret code), interventions, trainers, duty, people, vehicles, car shop, bank, inventory, jobs, administrators and statistics.
- **Rich-text case files** with a WYSIWYG editor.
- **Typed API client** generated from the backend's OpenAPI specifications (`src/app/shared/openapi`).
- **State management** with Akita, including filtering, and persistent preferences with localForage.
- **Login with one-time codes**: password plus an e-mailed code, handled by an HTTP interceptor.
- **Charts** with ngx-charts, **themes** and **Hungarian / English** translations with ngx-translate.
- **Deployment**: an nginx container image (`Dockerfile`, `docker/prod/default.conf`) or a small Express server (`server.js`) that serves the build and proxies the API.

The MDC started in 2023 from the structure of the [ARRP admin frontend](https://github.com/gbalazsfalvi/arrp-admin-frontend) and then grew its own law-enforcement features.

## Tech stack

Angular 13 · Angular Material · TypeScript · RxJS · Akita · ngx-translate · ngx-charts · OpenAPI Generator · nginx

## Run locally

Requirements: Node.js 14 or 16 (the version range supported by Angular 13) and a running backend.

```sh
npm ci
npm start   # serves on http://localhost:4200 and proxies the API using proxy-conf.json
```

Point `proxy-conf.json` at your backend instance.

## About this public copy

- The complete commit history since 2023 is kept, with the original dates.
- Before publication, live server addresses, personal domains and build archives (`dist.zip`) were removed from every commit, and the author identity was unified.
- The project name, asset folder and storage key inherited from the original project template were renamed in 2026; the API base path (`/translator/service`) was kept for compatibility with the backend.
