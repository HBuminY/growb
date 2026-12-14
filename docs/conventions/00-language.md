# Language

Two languages, two jobs.

## English

Code, comments, commit messages, and docs are English. That includes file names in `docs/`, component and function names, and notes that tell an agent or a developer what to do.

Turkish shows up in those places only when the Turkish itself is the subject: a quoted slogan, a UI string in an example, a brand spelling, or a proper name. The sentence around the quote stays English.

## Turkish

Everything a visitor can read on the site is Turkish. That includes page copy, navigation, buttons, form labels, titles, meta descriptions, alt text, Open Graph text, dates, error pages, and JSON-LD fields that repeat visible words.

`html` `lang` is `tr`. Do not ship an English sentence on a public page, and do not mix the two in one heading or button.

How that Turkish should sound is in [content/00-voice.md](../content/00-voice.md). The motto stays as written: “İşinizi büyütecek gerçek çözüm sunan dijital ajansınız.” Do not translate it into English on the site, and do not invent an English slogan to sit beside it.

## What this is not

Code identifiers can stay English (`pages.about`, `/hakkimizda` is a public URL and may be Turkish). A public URL is part of the site, so new paths follow the Turkish page they name. Internal symbols do not.
