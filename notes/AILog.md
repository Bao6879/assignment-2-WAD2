# AI Log

_I used Claude (Sonnet 5.5 and then Sonnet 5.6, occasionally Opus 5.5)._

Roadmap, planning, explaining the old (year 1) code, debugging and testing the lab code, and setup chores (copying files over). That means copied setup files and data (AGENTS.md, AI_GUIDELINES.md, the seeded logins into a temporary file). It did not write my application logic.

Wrote the CSS code to a lot of pages. All of them are in aiCSS/.

_I used the Continue extension in VS code (local qwen2.5-coder models) via Ollama for tab autocomplete throughout_

Which I checked and edited the output of.

Specific:

- Copied the passwords and logins of the seeded logins into a file so I could hash the passwords. The file was deleted afterwards.
- Reviewed my code and reported bugs with line number, which I fixed. Done by starting a scratch server and running tests against my API.
- Wrote the CSS code for most of the pages, which are in `aiCSS/`.
- Outlined how pages and components should be nested, which I then wrote.
- Gave short snippets (a few lines) for some logic and fixes, such as lookups, filtering and sorting.
- Explained things I didn't understand, like search params and hooks.
- Generated the sample comments in the database (Claude Opus 5.6)
- Built HTML design demos as a visual reference (I never looked at the code)
- Once, traced the page lag to the animated background repainting, and I applied the fix.
