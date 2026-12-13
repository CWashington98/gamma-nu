# Penn State Alphas

Website for the Mighty Gamma Nu Chapter of Alpha Phi Alpha Fraternity, Inc., chartered at Penn State on April 10, 1947. A static Astro site that hosts for free (GitHub Pages or Cloudflare) and is updated by asking an AI assistant or through a planned mobile admin page.

## Live preview & chapter demos

- **Chapter Handoff Hub (start here for e-board / undergrads):** https://cwashington98.github.io/gamma-nu/handoff/
- **5-Design Studio Selector:** https://cwashington98.github.io/gamma-nu/studio/
- **Phone Event Editor Demo:** https://cwashington98.github.io/gamma-nu/admin-demo/
- **Prototype Website:** https://cwashington98.github.io/gamma-nu/
- **Searchable Lineage (1947–2025):** https://cwashington98.github.io/gamma-nu/lineage/
- **Link-in-Bio Page:** https://cwashington98.github.io/gamma-nu/links/

Full chapter docs live in [`docs/HANDOFF.md`](docs/HANDOFF.md), [`docs/UPDATE-GUIDE.md`](docs/UPDATE-GUIDE.md), [`docs/STRATEGY.md`](docs/STRATEGY.md), and [`LINEAGE-QUESTIONS.md`](LINEAGE-QUESTIONS.md).

## Run it

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs dist/
```

## Pages

- `/` is the home page: the wall of names, Old Main photo, motto and charter members, the Instagram feed, programs, latest lines, officers, honors and membership.
- `/lineage/` lists every line from 1947 to today, with search (`/lineage/?q=washington`) and links from each DP or ADP to the line he crossed with.
- `/links/` is the link-in-bio page for Instagram.

## Updating content

Ask Claude or ChatGPT (with repo access), for example: "Add the Spring 2027 line" or "Update the e-board for next year." [AGENTS.md](AGENTS.md) tells the assistant where everything lives and which brand rules apply. If you'd rather do it by hand, all content is in `src/data/`.

## Hosting

**GitHub Pages (current).** `.github/workflows/deploy.yml` builds and publishes the site on every push to `main` and again every night, which pulls new Instagram posts and drops past events. Hosting is free, and the custom domain costs about $12 a year.

To move to the chapter's domain: in the repo's Settings, under Pages, add `pennstatealphas.com` as the custom domain, point the domain's DNS at GitHub Pages, then cancel the Wix plan. The site builds at the domain root by default, so nothing in the code changes.

**Cloudflare Pages (alternative).** Create a Pages project from the repo with build command `npm run build` and output directory `dist`. For the nightly refresh, add a Cloudflare deploy hook and call it from a scheduled workflow.

Whichever host you use, keep the repo in a GitHub account or organization the chapter controls, with at least two admins.

## Connecting Instagram

1. Switch @pennstatealphas to a Business or Creator account.
2. Create an app at developers.facebook.com, add the Instagram API with Instagram Login, and generate a long-lived token for the account.
3. Add it as the repository secret `IG_ACCESS_TOKEN` (Settings, then Secrets and variables, then Actions). On Cloudflare, add it as a build environment variable instead.

The nightly build refreshes the token, so it doesn't expire. Until a token is set, the feed shows archive photos and says so.

## Content sources

Text, lineage, honors and photos were imported from the current Wix site (pennstatealphas.com) in November 2026. Open questions about the lineage (spellings, missing names, lines without a recorded name) are tracked in [LINEAGE-QUESTIONS.md](LINEAGE-QUESTIONS.md). Run `npm run lineage:check` to find new ones.
