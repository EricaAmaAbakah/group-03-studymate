# Front end (presentation demo)

The StudyMate demo website, built from the Figma screens with plain HTML, CSS and JavaScript.

- A demo user (Erica) is already logged in. No real accounts are needed.
- All data is demo data kept in memory, so the site starts fresh every time it's opened or refreshed.
- Dates are worked out from today's date, so the demo always looks current.
- A live activity feed and counters simulate many students using the app at once.
- Each group has a chat: members can say they can't make it, they're running late, or post a pinned update (like a venue change).
- Session reminders: 1 hour before a session you've joined, a reminder banner appears with the time, venue and a link to the group chat. If you allow notifications (StudyMate asks when you join or create a group), it also shows as a browser notification. To see it in the demo, join or create a group that starts within the next hour.
- The same screens work on phones (bottom menu) and laptops (top menu, wider grid).
- Screens (same as Figma): Login, Home / Search, Group Details, Group Chat, My Groups, Create Group, Profile (rating, streak, achievements, reviews).
- "Coming soon" previews, linked the same way as the Figma prototype: Notifications (bell on Home), Study calendar and Study spots (When / Where on a joined group), Shared notes (Notes in a chat), Rate a session (past groups, Profile) and Leaderboard (Top Host badge on Profile).

**Suggested demo flow:** Home (watch Live activity) → search "DCIT 303" → open *Networks Exam Prep* → Join group → Open group chat → tap "Can't make it" → My Groups → + New group → Profile (tap the Top Host badge) → bell → Notifications → Log out → Log in.

Files: `index.html` (page shell and bottom menu), `styles.css` (mobile-first styles), `app.js` (screens and demo data).
