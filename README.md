# Zain Ul Abideen — Portfolio

A simple, responsive, one-page GitHub Pages portfolio for Zain Ul Abideen, Data Scientist / AI Engineer. It uses semantic HTML, system fonts, a small amount of JavaScript, and a single blue-teal accent. The page content and navigation remain available when JavaScript is disabled.

## Run locally

Extract the zip and open `index.html` in a browser. To serve the page over HTTP, run `python -m http.server 8000` from the extracted directory and open `http://localhost:8000`.

## Files

Keep these four files together at the root of the GitHub Pages publishing branch:

- `index.html` — navigation, profile, skills, six projects, highlights, and GitHub contact links.
- `styles.css` — responsive layout, typography, cards, color tokens, and keyboard focus styles.
- `script.js` — updates the copyright year.
- `README.md` — setup and project overview.

The stylesheet and script references use the `?v=aesthetic1` query string so browsers can fetch the updated assets instead of reusing older cached versions.

## Publish with GitHub Pages

1. Copy the four files to the root of the repository's publishing branch.
2. Open the repository's **Settings → Pages**.
3. Select the publishing branch and its `/ (root)` folder.
4. Save the settings and open the published Pages URL after deployment completes.

## Featured projects

1. [Zuban AI](https://github.com/zainulabideenab9-cloud/Zuban_AI) — Roman Urdu local-commerce assistant and evaluation engine.
2. [LahoreSmog](https://github.com/zainulabideenab9-cloud/Smog_prediction) — air-quality forecasting and outdoor planning. [Open the live app](https://lahoresmog.vercel.app).
3. [Apna Mistri](https://github.com/zainulabideenab9-cloud/Apna_Mistri) — mobile home-services marketplace.
4. [Business Reporting System](https://github.com/zainulabideenab9-cloud/Business-reporting-system) — business reporting and KPI dashboard.
5. [Smart Solar AI](https://github.com/zainulabideenab9-cloud/Smart-Solar-Ai) — solar and battery sizing and forecasting tool.
6. [Sales & Operations Dashboard](https://github.com/zainulabideenab9-cloud/sales-dashboard-sample) — sales-data cleaning and reporting dashboard.

## Project evidence shown on the page

- **Zuban AI:** 75 tests, 80.77% evaluation coverage, and a clean Ruff check.
- **LahoreSmog:** live application at [lahoresmog.vercel.app](https://lahoresmog.vercel.app).
- **Sales & Operations Dashboard:** 6,963 raw rows reduced to 6,878 analysis-ready rows.

The portfolio links to GitHub projects and the LahoreSmog live app. It does not include LinkedIn or email contact links.
