# Agentic SOC Lab

An in-browser lab that replays fourteen runs of an AI agent through an Azure architecture (APIM, Azure Firewall, Durable Functions, Sentinel) and tests behaviour detection, output integrity, a telemetry gap rule, a publication gate and tiered containment.

Live at https://saleemyousaf.co.uk/agentic-soc-lab/

Saleem Yousaf. Built by Cyber Spartans.

## Layout

- `index.html` the lab
- `guide/index.html` the implementation guide
- `assets/` stylesheet, engine, infographic and social card
- `data/` the fourteen fixture runs as CSV and JSON, and the test workbook
- `kql/` the three rules, each with a fixture version that runs in any Log Analytics query window

## Hosting

GitHub Pages from `main`, root folder. There is no CNAME file on purpose: this repo inherits the custom domain of saleem-yousaf.github.io and is served under /agentic-soc-lab/. Adding a CNAME here would try to claim the whole domain.

Headings use `assets/montserrat.woff2` (licence beside it); nothing is loaded from Google Fonts. `lab.css` restyles the shared nav on these pages only.

The matrix, the tiles at the top of `index.html` and the fixtures carry the same outcomes, so change them together.

The page loads `/nav.js` from the main site, which works because both are on the same origin. Opened from a local file the nav will be missing and the rest still works.

## Changing the data

`assets/lab.js` carries a copy of `data/telemetry.json`, and the matrix in `index.html` is generated from it. If you edit the fixtures, change all three together or the lab, the matrix and the download will disagree.

Everything is simulated. No Azure resources are called and no KQL is executed.
