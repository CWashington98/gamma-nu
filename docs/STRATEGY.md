# What should Gamma Nu’s website make possible?

**A student who knows nobody in Gamma Nu should be able to take part in its public work. A brother who graduated decades ago should be able to help that work continue.**

Discussion brief for the chapter, December 12, 2026. These are hypotheses for the e-board to test. No interviews, attendance studies or analytics informed this recommendation.

## Three possible reasons to invest

| Problem | What would tell us it’s real? | What the chapter would do |
| --- | --- | --- |
| Awareness | Students who would enjoy a program never hear about it. | Improve campus outreach, co-host promotion and social distribution. A redesigned homepage alone won’t reach them. |
| Participation | Students hear about the program but still have to ask a brother who can attend, what happens or where to go. | Give them one trustworthy link they can act on and share with a friend. |
| Continuity | Each new board has to reconstruct a recurring program or a piece of chapter history from personal accounts and old messages. | Preserve the public record in one place the next board inherits. |

Test participation first for the student audience. Continuity has the clearest evidence so far. The chapter already identified a missing line and confirmed two name corrections. A website can preserve that work even in a semester with no events posted.

## Try this with Ebony & Ivory Week

The chapter describes a collaboration begun with Beta Sigma Beta in 1984. Imagine a student receives a screenshot of a session in a group chat. They’ve never attended a Greek organization’s event.

**Before the event**, the link explains what happens at the session, who can attend, who is hosting, and the confirmed time and place. The student can save it and share the same link with a friend. If someone has to message an officer for routine details, find out which detail was missing.

**After the event**, the same link still explains the program. A future co-host can see an approved example from a previous year and reach the chapter. If a new date is unconfirmed, the page says so. No one has to prepare filler updates.

**At handoff**, a new officer can use last year’s link to understand the public promise and make the next confirmed update without calling the last webmaster. Private planning notes stay with the chapter.

This is a candidate experiment. The existing data describes the program. It supplies no confirmed date for this example.

## Test the premise before investing further

1. Ask an officer to recall the last three questions students asked about a public event. Capture the questions without collecting names or sharing private messages. If the main barrier was awareness, investigate distribution first.
2. Show five students outside the chapter’s immediate circle the exact material they would receive today. Ask each, “Would you go? Could you bring a friend? Show me how you’d find out and put it on your calendar.” Observe silently. Record what they could establish correctly, where they hesitated and what still required a DM.
3. If students get stuck, try a single revised invitation with a different small group using the same event facts. Count who can confidently make the right decision and find the next step unaided. A student who correctly decides the event is not for them has also succeeded.
4. At the event, ask first-time attendees what helped them decide to come. Count actual arrivals separately from calendar clicks. Small samples identify friction. They cannot establish a causal attendance lift.
5. Ask the next officer to update the time and then withdraw the event in a preview. If an old screenshot or link still sends someone to the wrong place, identify what the chapter can actually control.

**Stop rule.** If the current post already answers every question, a second publishing surface needs a different justification. Keep the institution’s history, program descriptions and contact route useful between semesters. Only add a calendar when someone will own it.

## Evidence from the prototype

As of `gamma-nu@b19bad8`, the tracked files match local `15caa4f`. On December 12, 2026, inspection found the following.

- `src/pages/links.astro` sends an Instagram bio visitor back to Instagram first and offers no direct link to events. `src/pages/index.astro` leads with Instagram and events.
- `src/data/events.json` and `src/data/instagram.json` each mark their content as samples. `src/components/Events.astro` allows a visitor to add a sample event to Google Calendar. An example can be mistaken for a commitment.
- `src/data/chapter.json` names four signature programs. `src/data/lineage.json` contains 252 named entries across 58 recorded lines. The records are incomplete. `LINEAGE-QUESTIONS.md` distinguishes confirmed corrections from unresolved questions.
- These observations describe the checked source files. They don’t establish how the chapter’s visitors behave, what officers have time to maintain or what a build with live social credentials serves.

## Brief for a future review

### Why

Students who encounter the Penn State Alphas need a reliable way to understand their public programs and decide whether to attend. Alumni need to find their lines and flag gaps. Partners and families need to understand the chapter’s work and reach it. Officer turnover makes information that depends on a single student fragile.

### What

Use the existing static site, chapter photographs, events, Instagram link, program descriptions, lineage search and correction route to serve those needs. Keep Instagram and public events prominent. Test whether a visitor can identify the intended audience, understand the status of an event and use the appropriate next step on a phone. Preserve the distinction between a confirmed historical record and an open question. Keep general membership information separate from invitations to public programs.

### Glossary and review prompts, ranked by design impact

| Term | Meaning and existing example | What to ask in review |
| --- | --- | --- |
| 1. [User need](https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs) | The result a person needs, such as deciding whether to attend a Gamma Nu event. | Can someone unfamiliar with the chapter make that decision? |
| 2. [Intended audience](https://schema.org/audience) | The people an invitation addresses, as in the events section’s general welcome. | Can a first-time visitor distinguish attending a program from pursuing membership? |
| 3. [Event status](https://developers.google.com/search/docs/appearance/structured-data/event) | Whether a scheduled event is happening, delayed, moved or canceled. The prototype already hides past events. | What does a student see after the original time changes? Is sample content unmistakable before any action? |
| 4. [Link purpose](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html) | The destination or action that a visitor expects, such as opening Instagram or saving to Google Calendar. | Can visitors predict where each button goes? |
| 5. [Persistent URI](https://www.w3.org/Provider/Style/URI) | A web address designed to remain usable over time, like a direct link to a recorded line. | Does a link shared with a brother still resolve after a new line is added? |
| 6. [Archival provenance](https://www.dublincore.org/specifications/dublin-core/dcmi-terms/terms/provenance/) | The history of a record’s custody and changes. The correction log preserves part of that history. | Can the historian distinguish the original record, the correction and who confirmed it? |
| 7. [Completion rate](https://www.gov.uk/service-manual/measuring-success/measuring-completion-rate) | The share of people starting a task who finish it, such as finding a particular line. | What counts as finishing, and how many people started? |
| 8. [Performance metric](https://www.gov.uk/service-manual/measuring-success/how-to-set-performance-metrics-for-your-service) | A measure of whether the service achieves its purpose, such as the share of test participants who correctly locate the event unaided. | What decision would this measure change? |

### Useful comparisons

- **Public services** test whether someone can complete a task without help. Borrow their task completion measures. A voluntary decision to stay home can still be an informed success.
- **Event listings** state audience, status, venue and time. Borrow their discipline about changes. An invitation to a public program conveys nothing about fraternity membership.
- **Archives** preserve provenance and stable references. Borrow their distinction between evidence and recollection. A chapter’s ability to verify a record does not settle permission to publish it.

### Decisions for the chapter

- **Recommend now** — Decide who can confirm a public invitation, how updates reach the site, and what happens when nobody takes that role. Keep unconfirmed examples out of personal calendars.
- **Decide before expanding the archive** — Who can authorize a photograph or correction, and where should a brother request removal? Keep unresolved testimony private until the chapter decides what belongs in public.
- **Defer** — Visitor tracking, member accounts, donation processing and automatic conversion of social posts into events. The first test needs none of them.
