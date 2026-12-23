# StudyMate Deployment Guide

- **Live URL:** https://studymate-group3.onrender.com
- **Source:** `src/client` (static HTML, CSS, and vanilla JS demo)
- **Blueprint:** `render.yaml` (static site, publish path `.` inside `rootDir: src/client`)

## Release & Branch Workflow
1. Keep main protected; develop on feature/chore branches and open a PR.
2. Verify all 8 core screens and 6 preview screens in desktop and mobile widths before merging.
3. Confirm zero console errors and working demo flow (search, join, chat, create group, profile, notifications, logout/login).
