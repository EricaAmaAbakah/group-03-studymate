# StudyMate

A mobile-friendly web app that helps University of Ghana students find and join study groups for their courses.

**UG Project Management – Group 03**

**Live site:** https://studymate-group3.onrender.com  
**Clickable Figma prototype:** https://www.figma.com/proto/mXaKfBCjm8TyIau08KZCjR?node-id=7-73&starting-point-node-id=7%3A73

## The problem

Finding people to study with is hard. Study groups are scattered across WhatsApp chats and notice boards, so many students end up studying alone or miss sessions.

## What StudyMate does

- Sign up and log in with a university email
- Search study groups by course code
- Join a group, or create one with a time, venue and size limit
- Get a reminder 1 hour before each session
- Chat with your group: say you can't make it, you're running late, or post a change
- Admins can remove fake groups and block users who break the rules

## Project plan at a glance

| | |
|---|---|
| Duration | 12 weeks |
| Team | 10 members |
| Budget | GH₵200 total (about GH₵20 per member), including a GH₵30 reserve (database, data, Claude Pro share) |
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

**In scope:** university email sign-up, creating/searching/joining groups, session scheduling, reminders, group chat, admin page.

**Out of scope (for now):** native Android/iPhone app, video calls, payments, student portal integration, other universities.

Any change to scope must go through a change request. See [Contributing](#contributing).

## Documents

| File | What it is |
|---|---|
| [Assignment 2 – Project Plan slides](docs/Assignment2_Project_Plan.pptx) | Integration and scope management presentation |
| [Assignment 2 – Project Plan report](docs/Assignment2_Project_Plan_Report.pdf) | The written report for Assignment 2 |
| [Assignment 3 – Time and Cost slides](docs/Assignment3_Time_and_Cost.pptx) | Schedule, critical path and budget |
| [Figma prototype (PDF)](design/StudyMate_Figma_Prototype.pdf) | Every screen, the coming-soon features and the roadmap |
| [Database schema](docs/database-schema.md) | Tables for users, groups, members, chat messages and reminders |

## Repository layout

```
docs/      Project plan report, presentation and other documents
design/    Figma links, wireframes and screen exports
src/       Application source code
  client/  Front end (screens and UI) – the live demo
prototypes/valerie-frontend/  Valerie's first version of the front end
  server/  Back end (API, login, reminders)
```

## Team

| Name | Role |
|---|---|
| Erica Ama Abakah | Group leader and UI developer |
| Nana Akosua Nimfah-Essuman | Scrum master (Jira board, tasks and deadlines) |
| Oluwanifemi Abdul-rahman Salami | Frontend developer |
| Abdulmalik Olamilekan Ajilogba | Backend developer |
| Alvin Afoakwa | Database developer |
| Nice Nyuife Vinyo | UX designer (Figma screens and prototype) |
| Stephanie Kyerewaa Adjapong | Business analyst (requirements) |
| Valerie-Anne Yayra Morveh | Documentation lead (reports and slides) |
| Bakah Bendov V.B | Tester (QA) |
| John Boadi Baah | GitHub and deployment lead |

TA / supervisor: Exodus Blessed Nyame

## Contributing

1. Pick a task from the Jira board and create a branch named after it, e.g. `feature/group-search`.
2. Commit small changes with clear messages.
3. Open a pull request and ask one teammate to review it.
4. Found a bug? Open an issue with the **Bug report** template.
5. Want to add or change a feature? Open an issue with the **Scope change request** template. The project leader checks the impact, and the team votes before any work starts.
