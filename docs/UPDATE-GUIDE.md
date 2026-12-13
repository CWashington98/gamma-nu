# How Gamma Nu could run the website from a phone

Proposal for the e-board • December 13, 2026

**The officer who knows the details enters them once.** The website handles formatting, previews, and removing past events. An officer can do the whole job without ChatGPT, GitHub or a design tool.

## Try a room change

Open [the event demo](Gamma-Nu-event-demo.html). Change the location to Alumni Hall. Look at **Homepage**, **Bio link** and **Caption**. Tap **Review changes**, check the old and new rooms, then **Publish in demo**. Try **Undo last update**.

For a second route, tap **Paste from ChatGPT → Use sample reply → Fill in the draft**. This imports a prepared example. The demo runs on your device, makes no network requests and forgets changes on reload. All dates, rooms and event announcements are examples.

## What officers would see

Bookmark one address, such as `/admin`. Sign in with your own account. The first screen shows the next event and its **Edit** button, followed by **Add event** and **Post a highlight**. Put infrequent updates under **Chapter details**. Keep page layout, fonts, hosting and design settings out of the editor.

| Job | What the officer supplies | What the site takes care of |
| --- | --- | --- |
| Announce a public event | Name, date, start and end, location, who can attend. Add a registration link or flyer if useful. | The homepage, the link in the Instagram bio, a shareable event page and a calendar link all use one entry. A ready-to-copy caption uses the same details. |
| Move or cancel it | Edit the existing event. Choose **Cancel event** if needed. | Keep the shared URL. Display the changed details or cancellation notice, remove obsolete registration actions and flag any outdated flyer. |
| Highlight a brother or service project | Approved photo, a short caption, date, and confirmation that it can be shared. | Size the photo, apply the chapter design and retain it in the archive. |
| Change officers | Confirm public names and roles for the new term. | Show one entry per brother and combine multiple roles. Review the list at the next term change. |
| Correct lineage | Send the historian the line, season, correction and who can confirm it. | Keep the published entry intact until a brother confirms it and the historian reviews the correction. |

Already copied a caption to Instagram or sent a group message? Correct that post or message separately. A calendar entry someone saved earlier may also need a manual update. Share the event link so students can check it before leaving.

## Set up once

1. **Pick one place to enter an event.** If the team already maintains a reliable public events calendar, use that as the source. Never require a second entry. Keep chapter meetings and private details out of the public calendar. If there is no maintained calendar, use the event editor as the source.
2. **Confirm the defaults.** Set Eastern time for University Park, chapter email, Instagram handle and link in bio once. Save approved venue names for reuse. Leave audience and room unconfirmed until the officer supplies them. Keep membership content general.
3. **Assign two chapter owners.** For example, the president and an alumni advisor. They can invite or remove officers and recover access. Give the communications chair and a backup individual permission to update public events and highlights. Keep the website accounts, domain and billing under chapter control.
4. **Agree on the publishing rule.** A designated editor can publish a confirmed public announcement after previewing it. Any draft with missing facts waits. A second person need only review exceptions the chapter specifies, such as a historical correction.
5. **Practice one handoff.** Invite the incoming officer, have them edit and undo a sample announcement on their phone, verify the public result, then retire outgoing access. Confirm both owners still have access and check the domain renewal contact.

## When ChatGPT helps

**Start with the phone form.** For a simple room change, edit that field directly. When a flyer already exists, an officer can upload the public flyer to ChatGPT, copy the reply and paste it into the editor. Use only information cleared for public release. Check every value, especially the year and room.

> Read this public Gamma Nu event flyer. Reply with exactly six lines, in order. No labels, bullets, or extra text. Use a single ? for any missing or uncertain value. Never guess the year, time, audience or room.
>
> 1. Event name
> 2. Date as YYYY-MM-DD
> 3. Start in 24-hour HH:MM, Eastern
> 4. End in 24-hour HH:MM, Eastern
> 5. Location including room
> 6. Who can attend

If copying becomes a recurring chore, test **Upload flyer** inside the editor. An optional AI service would fill the same draft for review. Direct editing from ChatGPT could come later if officers routinely work there. Give it permission to prepare drafts only. A chapter editor always reviews and publishes.

[ChatGPT uploads](https://help.openai.com/en/articles/8555545) depend on account settings and usage limits. [Connected app actions](https://help.openai.com/en/articles/11487775) depend on the app and workspace. [API billing](https://help.openai.com/en/articles/9039756) is managed separately. No paid integration is required for the demo.

## What still needs building

The public prototype uses Astro and GitHub Pages. As of December 13, 2026, the local source at `gamma-nu@15caa4f` reads sample events at build time and schedules nightly rebuilds. An officer cannot publish directly from the demo.

- **First pilot** — Test an existing calendar or a managed editor with two undergraduates. The chosen tool needs individual sign-in, phone editing, a preview and a way to restore an earlier version. Check the actual cost of editor permissions before committing. If the chapter has no regular updater, keep program pages useful year-round and link to Instagram for announcements.
- **First live outcome** — Update one confirmed event once and verify both student destinations show the correction. Keep the same identifier when the room changes. The static site needs a publishing service to trigger a rebuild after approval, or a shared source for published events that both pages read. A nightly refresh alone is too slow for a room change. Show **Publishing** until the public result is verified. On failure, keep the last good version and tell the editor to retry.
- **Check reliability** — Test cancellation, the no-events fallback, all-day and multi-day programs, Eastern time during daylight saving changes, and what visitors outside Pennsylvania see. Remove all sample events and calendar links before launch. Decide who handles failures before switching domains.
- **Expand only after the pilot** — Add spotlights and officer handoff if the event flow saves work. Keep the public website useful when Instagram or AI is unavailable.

## What counts as easy

Give two students the same approved event announcement and no instructions. Compare the time and number of steps with their existing routine, including correcting a room and sharing the update. Aim for an accurate draft and submission in under a minute, with no developer assistance. Measure the delay until students can see it separately. Repeat with a new officer. If the current calendar already does the job faster, connect it and skip the extra form.
