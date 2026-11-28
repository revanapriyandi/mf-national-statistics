# Counted

A static reading room for Japan’s official statistics: population, work and prices, health and households, prefectures, and energy and emissions. Every figure names its publication and year.

The pages live in `app/` and open with no build step. `node serve.ts` serves them at http://localhost:8080. `main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json`.

Licensed under the MIT License.
