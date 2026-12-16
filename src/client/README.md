# Front end (presentation demo)

The StudyMate demo website, built from the Figma screens with plain HTML, CSS and JavaScript.

- A demo user (Erica) is already logged in. No real accounts are needed.
- All data is demo data kept in memory, so the site starts fresh every time it's opened or refreshed.
- Dates are worked out from today's date, so the demo always looks current.
- A live activity feed and counters simulate many students using the app at once.
- Each group has a chat: members can say they can't make it, they're running late, or post a pinned update (like a venue change).
- The same screens work on phones (bottom menu) and laptops (top menu, wider grid).
- Screens: Login, Home / Search, Group Details, Create Group, My Groups (plus Profile).

**Suggested demo flow:** Home (watch Live activity) → search "DCIT 303" → open *Networks Exam Prep* → Join group → Open group chat → tap "Can't make it" → My Groups → + New group → Profile → Log out → Log in.

Files: `index.html` (page shell and bottom menu), `styles.css` (mobile-first styles), `app.js` (screens and demo data).
