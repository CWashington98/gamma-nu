# Gamma Nu Website Modernization — Chapter Handoff Packet

**This packet is a complete guide for replacing the Gamma Nu Chapter's Wix website (`pennstatealphas.com`) with a faster, on-brand site that costs roughly $12–$21 per year and updates itself from Instagram.** Start with **Section 6** to make five quick decisions at your next executive board meeting before anyone switches the domain or cancels Wix.

Prepared for the Mighty Gamma Nu Chapter of Alpha Phi Alpha Fraternity, Inc. (The Pennsylvania State University, University Park — chartered April 10, 1947).

---

## 1. Why Make This Switch?

Right now, `pennstatealphas.com` runs on Wix. Connecting a custom domain on Wix requires a paid subscription (typically **$225–$369 per year** including domain renewal). Even with that bill, the site is hard to keep current across yearly officer turnover—its footer copyright still reads 2011, and several sections go stale between semesters.

The proposed replacement is built around what brothers already do:

| Area | Current Wix Site | New Gamma Nu System |
| --- | --- | --- |
| **Annual cost** | ~$225–$369/year (paid Wix plan + domain) | **~$12–$21/year** (domain renewal only; hosting and automation run on free tiers) |
| **5-year cost** | ~$1,125–$1,845 | **~$60–$105** |
| **Staying fresh** | Someone must log into Wix and manually edit pages | **Pulls new posts from `@pennstatealphas` automatically** |
| **Making updates** | Desktop drag-and-drop editor; easy to break layout | **Mobile-friendly form** (planned in Phase 3) — under 60 seconds from a phone |
| **Quiet semesters** | Old events and dates sit around until someone deletes them | **Past events disappear automatically**; core history, programs, and lineage stay accurate year-round |
| **Branding** | Generic Wix template limits | **Built strictly to Alpha Phi Alpha Black & Old Gold standards** and Gamma Nu heritage |

**The guiding rule:** *Publish once, show everywhere, preserve forever.* If nobody touches the site for an entire academic year, it should still look sharp, stay accurate, and pull fresh campus life from Instagram.

---

## 2. What Is Already Built

A working prototype and interactive demos are ready for the chapter to test today. None of these change the live `pennstatealphas.com` site yet.

| Asset | Where to View It | Status & What to Know |
| --- | --- | --- |
| **Chapter Handoff Hub** | [cwashington98.github.io/gamma-nu/handoff](https://cwashington98.github.io/gamma-nu/handoff/) | Single shareable page for undergrads and e-board linking the demos, cost comparison, five board decisions, and rollout plan. |
| **5-Design Studio Selector** | [cwashington98.github.io/gamma-nu/studio](https://cwashington98.github.io/gamma-nu/studio/) | Interactive side-by-side showcase of five visual directions: **Old Main** (recommended homepage), **Roll Call** (interactive lineage), **Generations** (1948 vs. modern photo slider), **Scrapbook** (campus life), and **Event Pass** (events). |
| **Phone Admin Mockup** | [cwashington98.github.io/gamma-nu/admin-demo](https://cwashington98.github.io/gamma-nu/admin-demo/) | Clickable simulation of the planned Phase 3 mobile editor. Try changing an event's room—or pasting a ChatGPT flyer summary—and watching the homepage, bio link, and caption update together. |
| **Live Prototype Site** | [cwashington98.github.io/gamma-nu](https://cwashington98.github.io/gamma-nu/) | Live demo hosted on GitHub Pages. Includes the Home page, searchable Lineage (58 lines, 252 recorded brothers from 1947–2025), and a `/links` link-in-bio page (a free Linktree replacement). Uses **sample events** and **archive photos** until connected to live accounts. |
| **Source Code Repository** | [github.com/CWashington98/gamma-nu](https://github.com/CWashington98/gamma-nu) | Public repository holding the website code, lineage data, full guides (`docs/`), and AI maintenance rules (`AGENTS.md`). |
| **Phone Update & Handoff Guide** | [docs/UPDATE-GUIDE.md](https://github.com/CWashington98/gamma-nu/blob/main/docs/UPDATE-GUIDE.md) | Detailed walkthrough of the phone-first update workflow, including the exact 6-line ChatGPT prompt for extracting details from a public flyer. |
| **Lineage Verification List** | [LINEAGE-QUESTIONS.md](https://github.com/CWashington98/gamma-nu/blob/main/LINEAGE-QUESTIONS.md) | 11 open historical questions for the historian and prophytes (including the missing *Souljas of the Night* line, blank entries, and spelling checks). Two spelling corrections (charter member Wallace Triplett III and Fall 2006/2007 brother Marcus J. Kellam) are already confirmed and applied. |

---

## 3. Who the Site Serves

Every page has one clear job, ranked by priority:

1. **Penn State students (Primary):** Someone sees Gamma Nu on campus or Instagram and checks the site. Within 15 seconds, they should see who the brotherhood is, what is coming up next, and how to follow `@pennstatealphas` or attend a public event.
2. **Alumni brothers:** A permanent digital home for the 78th House—searchable lineage back to 1947, chapter milestones (like Gamma Nu's 80th charter anniversary on April 10, 2027), and a simple way to reconnect or flag historical corrections.
3. **University staff, campus partners, sponsors, and families:** Immediate proof of credibility—signature programs (Alpha Week, Ebony & Ivory Week, the Dr. Martin Luther King Jr. Oratorical Contest, and the Miss Black & Gold Scholarship Pageant), chapter honors, and a clear contact route.

---

## 4. How the System Works (Plain English)

The site is built with **Astro** (a modern tool that generates fast, pre-built web pages) and hosted on **Cloudflare** (a cloud platform whose free tier easily handles student-organization traffic).

### Two-Way Instagram Connection (Free via Meta's Official API)

Meta provides an official **Instagram Login API** (a direct software connection) at no cost for free Instagram Business or Creator accounts. Switching `@pennstatealphas` to a Business or Creator account takes two minutes in Instagram settings and does **not** require a linked Facebook page.

- **Instagram to Website (Zero extra work — planned in Phase 2):** Brothers post on `@pennstatealphas` as usual. Every 15 minutes, a small scheduled job on Cloudflare checks for new posts and updates the website gallery automatically. It also renews Instagram's 60-day access key (token) automatically, and unlike GitHub's free scheduled jobs—which pause after 60 days without code edits—Cloudflare keeps running all summer.
- **Website to Instagram (One-step publishing — optional Phase 4):** An officer enters an event once in the mobile admin page. The system updates the homepage, the `/links` bio page, and Google Calendar links, and can generate a branded graphic and caption to post straight to Instagram after one approval.

### Updating Content Without a Developer

Undergraduate officers should never have to learn GitHub, code, or design software.

- **Today (Prototype / Phase 1):** All chapter content lives in simple text files (`src/data/`) inside the repository. An officer or volunteer can ask Claude or ChatGPT to update officers, events, or lineage by following the built-in rules in `AGENTS.md`.
- **Planned Mobile Admin Page (Phase 3):** An officer signs into a simple mobile page (such as `pennstatealphas.com/admin`), enters event details (name, date, time, room, who can attend), previews the result, and taps Publish. Changing a room updates every link at once, with an Undo button if anything looks wrong.
- **Optional ChatGPT Flyer Helper:** If the chapter already made an event flyer, an officer can upload the public flyer to ChatGPT with the 6-line prompt in `Gamma-Nu-update-guide.md` and paste the reply into the form. No paid AI subscription is required.

### Technology & Estimated Annual Cost

| Component | Plain-English Role | Expected Cost |
| --- | --- | --- |
| **Astro** | Builds fast, mobile-friendly pages that show up cleanly in Google search | $0 (free open-source software) |
| **Cloudflare Static Hosting** | Serves the public website worldwide | $0 (unlimited page views on free tier) |
| **Cloudflare Workers & Scheduled Jobs** | Runs the 15-minute Instagram sync, renews the 60-day Instagram access key, and powers the future admin page | $0 (free up to 100,000 runs/day; syncing every 15 minutes uses 96/day) |
| **Cloudflare D1 Database** | Stores events, officers, and chapter honors | $0 (free tier covers millions of views/day) |
| **Cloudflare R2 Storage** | Stores chapter photos and flyers | $0 (10 GB free per month, no bandwidth fees) |
| **Meta Instagram API** | Connects `@pennstatealphas` via a free Meta developer app | $0 |
| **GitHub** | Stores the website code and full edit history | $0 |
| **Domain (`pennstatealphas.com`)** | Keeps the chapter's web address registered at the domain registrar | **~$12–$21/year** |

*Note: Free-tier allowances are far above normal chapter traffic, though provider terms can change over time. Optional paid AI features (such as automatic flyer scanning inside the admin page) would be billed separately only if the chapter chooses to add them later.*

---

## 5. Governance, Ownership, and Brand Rules

Most student-organization websites break down at graduation, not at launch. Put these four habits in place from day one:

### 1. Chapter-Owned Accounts Only (No Personal Ownership)
The domain registrar (the company where `pennstatealphas.com` is registered), Cloudflare account, GitHub account or organization, and Meta developer app **must belong to a chapter email** (such as `pennstatealphas@gmail.com`) with **at least two active administrators**—for example, the Chapter President and an Alumni Advisor. Never tie ownership or billing to a single undergrad's personal account.

### 2. Clear Officer Roles
| Role | Responsibility | Access Level |
| --- | --- | --- |
| **President & Alumni Advisor** | Hold master account access, approve domain/billing, add/remove officers after elections | Account Owners |
| **Social Media / Communications Chair** (+ 1 backup) | Publish and update public events, post campus highlights, keep `@pennstatealphas` connected | Content Editor |
| **Historian** | Verify lineage additions, resolve items in `LINEAGE-QUESTIONS.md`, approve archival photos | Archive Editor |
| **Chapter Brothers** | Share flyers, suggest highlights, submit lineage corrections | Contributor (no login needed) |

### 3. Brand & Fraternity Policy Guardrails
- **Official colors only:** Black (`#000000`) and Old Gold (`#BB8D09`), paired with warm limestone white (`#ECE7DB`) for readable text.
- **Typography:** Montserrat is used as the free web stand-in for Gotham (Alpha Phi Alpha's licensed corporate font). If the chapter licenses Gotham, swap one font setting in `src/styles/global.css`.
- **Official marks:** Never stretch, recolor, or alter official fraternity marks downloaded from `apa1906.net` (Alpha Phi Alpha's national website). Get chapter advisor sign-off on the Gamma Nu crest and chapter photos before switching the main domain.
- **Membership content:** Keep membership pages general—official eligibility standards (including Gamma Nu's 2.7 GPA requirement) and a general chapter contact email only. Never publish intake dates, schedules, or membership process details.
- **Lineage accuracy:** Never guess a brother's name or spelling. Log doubts in `LINEAGE-QUESTIONS.md` and only update `src/data/lineage.json` once confirmed by a brother or the historian.

### 4. The 15-Minute Annual Officer Handoff Checklist
Run this once a year right after chapter elections:
- [ ] Confirm both Owners (President + Alumni Advisor) can sign into the domain registrar, Cloudflare, GitHub, and the Meta developer app.
- [ ] Confirm `pennstatealphas.com` auto-renewal is on and the billing card is current.
- [ ] Invite the incoming Communications Chair and Historian to manage content; remove graduated/outgoing access.
- [ ] Update the officer roster for the new term (under 5 minutes).
- [ ] Have the new Communications Chair run one practice drill on their phone: add a test event, move its room, preview it, and undo/delete it.
- [ ] Confirm `@pennstatealphas` posts are still syncing automatically.

---

## 6. Five Decisions for Your Next Chapter Meeting

Before moving off Wix, the executive board should decide five things:

1. **Audit what Wix is doing today:** Check the exact annual Wix bill and confirm whether anyone still uses the old Wix pages—specifically the **Brotherhood Lounge** (member area), **Member Login**, **Webmaster Login**, or **Miss Black & Gold** interest forms. *(Replace any actively used form with a free alternative before cancelling Wix; drop anything abandoned.)*
2. **Name two permanent account owners:** Pick the two officers/advisors (e.g., President + Alumni Advisor) who will control the chapter's domain, Cloudflare, GitHub, and Meta accounts.
3. **Choose the visual direction:** Open the [5-Design Studio Selector](https://cwashington98.github.io/gamma-nu/studio/) together and confirm whether to launch with the recommended combination (**Old Main** homepage + **Roll Call** interactive lineage + **Event Pass** upcoming events).
4. **Get chapter advisor sign-off:** Have the advisor review the crest, photos, and membership section wording.
5. **Offer a Neo a real portfolio role (optional):** Ask if an undergrad in Computer Science (CS), Information Sciences and Technology (IST), Engineering, or Marketing wants to co-lead the launch—it is a strong resume line (*"Migrated chapter web platform to Astro and Cloudflare, cutting annual hosting costs ~90% and automating social media sync"*).

---

## 7. Phased Rollout Plan

Ship in four small stages so the chapter sees value right away and only builds what gets used:

| Phase | Goal | Done Looks Like |
| --- | --- | --- |
| **Phase 1: Foundation** | Launch the redesigned Astro site on Cloudflare and retire Wix | `pennstatealphas.com` serves the new site; all sample events and archive preview photos are removed or replaced; old Wix plan is cancelled after confirming no needed pages or forms are lost. |
| **Phase 2: Instagram Auto-Sync** | Keep the site fresh automatically | `@pennstatealphas` is switched to a free Business/Creator account; Cloudflare pulls new posts every 15 minutes and renews the 60-day access key automatically. |
| **Phase 3: Mobile Admin Page** | Let non-technical officers update events & officers from a phone | Two undergrads with zero instructions can publish an event, change a room, and undo a mistake in under 60 seconds. |
| **Phase 4: Unified Publishing** *(Optional)* | Publish to website + Instagram in one step | Creating an event in `/admin` generates a branded graphic and caption and publishes to both the site and Instagram after officer approval. |

---

## 8. Copy-and-Paste Pitch (For E-Board or Chapter Group Chat)

Customize the bracketed details below before sending:

> **Proposal: Upgrade pennstatealphas.com & cut Wix costs ~90%**
>
> Brothers — our current Wix site (`pennstatealphas.com`) costs the chapter roughly $225–$370/year and still goes out of date between semesters. [Name] put together a modern prototype built around Gamma Nu's Black & Old Gold brand:
>
> - Chapter Handoff & Demos (start here): https://cwashington98.github.io/gamma-nu/handoff/
> - 5-Design Selector: https://cwashington98.github.io/gamma-nu/studio/
> - Phone Event Editor Demo: https://cwashington98.github.io/gamma-nu/admin-demo/
> - Live prototype site: https://cwashington98.github.io/gamma-nu/
> - Hosting cost: ~$12–$21/year (domain only, free Cloudflare hosting)
> - Stays fresh automatically by pulling our `@pennstatealphas` Instagram posts
> - Searchable lineage back to 1947 (plus a short list of lineage questions for our historian and prophytes to confirm)
> - Designed so any non-technical officer can update events from their phone in under a minute
>
> Before we touch the real domain, we just need 10 minutes to check what we currently pay Wix, confirm nobody still uses the old Wix logins/forms, and get advisor sign-off. Also, if any Neo wants to co-lead this as a resume/portfolio project, reach out—[I/we] can walk you through the setup.

---

## 9. Technical Appendix (For the Developer or Tech-Savvy Officer)

### Repository & Current State
- **GitHub Repository:** `https://github.com/CWashington98/gamma-nu`
- **Live GitHub Pages Demo:** `https://cwashington98.github.io/gamma-nu/` (plus `/handoff/`, `/studio/`, `/admin-demo/`)
- **Before Production Cutover:** Remove the temporary `.review-bar` prototype strip in `src/layouts/Layout.astro` before pointing `pennstatealphas.com` at the site.
- **Cloudflare Deployment Config:** `gamma-nu/wrangler.jsonc` is already configured to serve the built `dist/` folder via Cloudflare Workers Static Assets.

### Common Commands (Run inside `gamma-nu/`)
```bash
npm install            # Install project packages
npm run dev            # Run local preview at http://localhost:4321
npm run check          # Run Astro and TypeScript error checks
npm run build          # Sync Instagram (if IG_ACCESS_TOKEN is set) and build static files into dist/
npm run lineage:check  # Flag unlinked DP/ADP names, blank entries, and numbering gaps in lineage.json
```

### Key File Map (Inside the `gamma-nu/` Repository)
- `src/data/chapter.json` — Officers, signature programs, chapter honors, eligibility standards, contact email, social links
- `src/data/lineage.json` — All 58 recorded lines (newest line first)
- `src/data/events.json` — Upcoming events (switch `"sample": false` once real events replace the examples)
- `src/data/instagram.json` — Populated automatically by `scripts/sync-instagram.mjs`
- `src/styles/global.css` — Brand color variables (`--black`, `--gold`, `--gold-leaf`, `--limestone`) and typography
- `AGENTS.md` (linked as `CLAUDE.md`) — Rules and file map for AI coding assistants
- `LINEAGE-QUESTIONS.md` — Unresolved lineage records awaiting confirmation from prophytes or the historian

### Important Engineering Notes for Phases 2–4
1. **Move scheduled sync to Cloudflare Cron Triggers** once hosted on Cloudflare. GitHub Actions automatically disables scheduled workflows after 60 days with no repository commits, which would pause Instagram sync over summer break.
2. **Automate Meta's 60-day token refresh** inside the Cloudflare Worker. Store the refreshed token in Cloudflare KV (Cloudflare's key-value storage) or encrypted D1, and send an alert email to the chapter owners if a refresh fails.
3. **Prevent two-way sync loops in Phase 4:** Record each Instagram `media_id` alongside its internal event/post record in D1 so posts published *from* the website are not imported back as duplicates on the next sync.
4. **Remove all sample content before switching the domain:** Clear placeholder entries in `src/data/events.json` (so students do not save sample dates to Google Calendar) and switch `src/data/instagram.json` from archive previews to the live `@pennstatealphas` feed.
