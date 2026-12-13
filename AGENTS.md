# Gamma Nu website: agent guide

You are editing the website of the Mighty Gamma Nu Chapter of Alpha Phi Alpha Fraternity, Inc. at Penn State. The person asking is usually a chapter officer, not a developer. Make the change, run `npm run build`, and summarize what changed in plain language.

## Who the site is for

In priority order: Penn State students deciding whether to come out to an event or follow the chapter, alumni brothers (lineage, anniversaries, giving back), and the university, partners and families checking that the chapter is credible. The site's job is to turn a visit into an Instagram follow or a seat at the next event. Keep those two calls to action at the top of the home page.

## Where content lives

Every routine edit is a data edit. Pages read from these files; change the data, not the page markup.

| Request | File |
| --- | --- |
| New event, event change | `src/data/events.json` (past events drop off on their own; set `"sample": false` once real events are in) |
| New e-board, officer change | `src/data/chapter.json` → `officers` |
| New line crossed, lineage correction | `src/data/lineage.json` (newest line first) |
| Program text, honors, eligibility, links | `src/data/chapter.json` |
| Instagram feed | Synced automatically by `scripts/sync-instagram.mjs`. Leave `src/data/instagram.json` alone. |

A new line goes at the top of `lineage.json`:

```json
{
  "id": "spring-2027",
  "season": "Spring",
  "year": 2027,
  "name": "LINE NAME AS THE CHAPTER STYLES IT",
  "brothers": [{ "n": 1, "name": "First M. Last" }],
  "dp": ["Name"],
  "adp": ["Name"]
}
```

`id` is `season-year`, lowercase; add `-2` when two lines share a season. Use `"name": null` when a line name or brother's name is not on record. Copy line names exactly as given, including Greek letters and numerals used as letters (`REIΓΝ OF PHIDELITY`, `DI7INE INTERVENTION`).

Change a name in the lineage only on a brother's confirmation. Log anything doubtful (a spelling, a missing name, a DP who doesn't match a brother) in `LINEAGE-QUESTIONS.md`, and run `npm run lineage:check` after every lineage edit. When an answer comes in, apply it and move the item to the file's Resolved section, noting who confirmed it.

## Brand rules

The fraternity enforces its brand standards, and a violation can affect the chapter's standing.

- Colors come only from the tokens in `src/styles/global.css`: black and old gold, with limestone for text.
- The typeface is Montserrat, standing in for the fraternity's Gotham.
- Use official fraternity marks only as downloaded from apa1906.net, unaltered. The Gamma Nu crest (`public/img/gamma-nu-crest.webp`) is the chapter's own mark.
- Membership content stays general: eligibility and a contact email. Intake details, dates and process stay off the site.
- Write the chapter's name as "Alpha Phi Alpha Fraternity, Inc." on first mention.

## Voice

Plain, confident, brief. Sentence case for headings. Address readers directly ("Email the chapter"), and name things the way a student would.

## Before you finish

`npm run build` must pass. Open a pull request rather than pushing to `main`, so a brother can review the change; merging to `main` publishes the site. Note: remove the temporary `.review-bar` prototype strip in `src/layouts/Layout.astro` before switching `pennstatealphas.com` to production.
