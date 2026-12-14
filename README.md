# Uplight Labs

Central, internal home for what the corporate marketing team builds with Claude: brand styles, skills, components, products, templates and prompts.

## Structure

- `index.html`, `styles.css`, `app.js` — the static site shell (no build step).
- `components.js`, `components-micro.js`, `components-interface.js`, `components-blocks.js`, `components-more.js`, `components-scenes.js` — source for every component. The live preview and the code shown on each page both come from these files.
- `assets/fonts/` — MarkOT Book, Medium and Bold.
- `uplight-dot-com/` — the Uplight Dot Com page: `preview/` is a static copy of the rebuilt uplight.com homepage shown in the live mockup, `admin/` holds the CMS screenshots, `page.css` and `page.js` style and run the page. The page text is in `index.html` (section `uplight-dot-com`). To refresh the mockup, rebuild the homepage in the site project and copy its output into `preview/`.
- `components-simulator.js` and `demand-stack-simulator/` — the Demand Stack Simulator block (compact preview on its Labs page) and its standalone full page at `/demand-stack-simulator/`. Both run the same component code; the page sets `data-mode="full"`.
- `labs/` — the original Claude Design source of the shell (reference only).

## Deploy

Import the repo in Vercel as a static site: Framework Preset **Other**, no build command, output directory blank. Every push to `main` redeploys.

## Add a page

Add a `<section class="page" data-id data-group data-title data-desc>` in `index.html`. Add `data-soon` for an empty placeholder or `data-tag="New"` for a badge. To add a component, add an entry (with `group`, `title`, `desc`, `html`, `css`, `init`) to one of the `components-*.js` files. Its page and sidebar item are generated automatically.

## AI Registry (Asana)

`registry-data.js` holds a snapshot of the Asana board. To refresh it, give Claude a new screenshot of the board.
Signed-in Asana users see live data. This needs:

1. An app at https://app.asana.com/0/my-apps with the redirect URL `https://<your-site>/asana-callback.html`.
2. Two Vercel environment variables: `ASANA_CLIENT_ID` and `ASANA_CLIENT_SECRET`. Redeploy after adding them.

`api/asana-token.js` swaps the sign-in code for a token (the secret never reaches the browser) and `api/asana-api.js`
passes only the registry's calls through to Asana with the person's own token, so Asana's permissions decide what they see.
