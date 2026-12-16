# StudyMate

A mobile-friendly web app that helps University of Ghana students find and join study groups for their courses.

**UG Project Management – Group 03**

**Live site:** https://studymate-group3.onrender.com

## The problem

Finding people to study with is hard. Study groups are scattered across WhatsApp chats and notice boards, so many students end up studying alone or miss sessions.

## What StudyMate does

- Sign up and log in with a university email
- Search study groups by course code
- Join a group, or create one with a time, venue and size limit
- Get a reminder 1 hour before each session
- Admins can remove fake groups and block users who break the rules

## Project plan at a glance

| | |
|---|---|
| Duration | 12 weeks |
| Team | 10 members |
| Budget | GH₵1,500 maximum |
| Tools | Jira (tasks), GitHub (code), Slack (communication), Figma (design) |

### Milestones

| Milestone | When | What it means |
|---|---|---|
| M1 | End of Week 2 | Scope and requirements approved |
| M2 | End of Week 4 | Figma designs approved |
| M3 | End of Week 8 | All features built |
| M4 | End of Week 10 | Testing passed, bugs fixed |
| M5 | End of Week 12 | App launched and presented |

### Scope

**In scope:** university email sign-up, creating/searching/joining groups, session scheduling, reminders, admin page.

**Out of scope (for now):** native Android/iPhone app, video calls or chat, payments, student portal integration, other universities.

Any change to scope must go through a change request. See [Contributing](#contributing).

## Repository layout

```
docs/      Project plan report, presentation and other documents
design/    Figma links, wireframes and screen exports
src/       Application source code
  client/  Front end (screens and UI)
  server/  Back end (API, login, reminders)
```

## Team

| Name | Role |
|---|---|
| Erica Ama Abakah | Project leader and UI developer |
| Nana Akosua Nimfah-Essuman | |
| Oluwanifemi Abdul-rahman Salami | |
| Abdulmalik Olamilekan Ajilogba | |
| Alvin Afoakwa | |
| Nice Nyuife Vinyo | |
| Stephanie Kyerewaa Adjapong | |
| Valerie-Anne Yayra Morveh | |
| Arimeyaw Bartah Mohammed | |
| John Boadi Baah | |

TA / supervisor: Exodus Blessed Nyame

## Contributing

1. Pick a task from the Jira board and create a branch named after it, e.g. `feature/group-search`.
2. Commit small changes with clear messages.
3. Open a pull request and ask one teammate to review it.
4. Found a bug? Open an issue with the **Bug report** template.
5. Want to add or change a feature? Open an issue with the **Scope change request** template. The project leader checks the impact, and the team votes before any work starts.
