# Remember Me

A static, single-page data story about sleep quality and cognitive performance
in the 2022 Health and Retirement Study. Built with React, Vite, D3 utilities,
and CSS; no statistical runtime is required to view the site.

## Local development

Use Node 20.19+ or 22.12+:

```sh
npm ci
npm run dev
npm run build
npm run preview
```

The Vite base path is `/Remember-Me-Data-Scrollytelling/` for the GitHub Pages
project site. The preview and development server print the local URL.

## Local research and export

`ref/`, `PLAN.md`, and `PROGRESS.md` are ignored when present. Never commit
respondent-level data, identifiers, reference materials, or restricted outputs.
`scripts/export-data.R` reads the ignored `ref/randhrs2022_v1.csv` and recreates
the original survey design and reduced linear model, writing only aggregate
distributions and model-estimated group means to `src/data.json`. It requires R
and the `readr`, `dplyr`, `survey`, and `jsonlite` packages:

```sh
Rscript scripts/export-data.R
```

The exporter checks the report's sample sizes and key estimates and rejects
group/bin cells with fewer than 11 observations. This check is not a substitute
for review of the applicable HRS agreement, disclosure rules, or the possibility
of identifying small cells by combining outputs. Intervals in
the site are confidence intervals for conditional group means, not individual
prediction intervals.

## Deployment and publication gate

The Pages workflow deploys `dist/` automatically on pushes to `main` and also
supports manual dispatch. **Do not push to main or run it until** the team has
confirmed HRS/RAND publication permissions, appropriate citation, and
disclosure review of every aggregate and model output.
Inspect the built artifact independently; the workflow's file-extension check
is only a basic safeguard. Configure GitHub Pages to use GitHub Actions with the
owner's approval.