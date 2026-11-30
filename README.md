# Penn State Alphas

Website for the Mighty Gamma Nu Chapter of Alpha Phi Alpha Fraternity, Inc., chartered at Penn State on April 10, 1947. A static Astro site meant to run on Cloudflare's free tier and to be updated by asking an AI assistant.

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

## Hosting (about $12 a year, for the domain)

1. Push this repo to a GitHub account the chapter controls, with at least two admins.
2. In Cloudflare, go to Workers & Pages, create a Pages project from the repo, and set the build command to `npm run build` and the output directory to `dist`.
3. Point `pennstatealphas.com` at the Pages project, then cancel the Wix plan.

## Connecting Instagram

1. Switch @pennstatealphas to a Business or Creator account.
2. Create an app at developers.facebook.com, add the Instagram API with Instagram Login, and generate a long-lived token for the account.
3. In Cloudflare Pages, go to Settings and then Environment variables, and add `IG_ACCESS_TOKEN`.
4. Create a Cloudflare deploy hook and save its URL as the GitHub secret `CF_DEPLOY_HOOK`. `.github/workflows/nightly.yml` rebuilds every night, which pulls new posts and refreshes the token.

Until a token is set, the feed shows archive photos and says so.

## Content sources

Text, lineage, honors and photos were imported from the current Wix site (pennstatealphas.com) in November 2026. Open questions about the lineage (spellings, missing names, lines without a recorded name) are tracked in [LINEAGE-QUESTIONS.md](LINEAGE-QUESTIONS.md). Run `npm run lineage:check` to find new ones.
