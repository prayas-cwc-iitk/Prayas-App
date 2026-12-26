# Prayas App

A web application for **Prayas, IIT Kanpur**, built to help volunteers and coordinators manage teaching activities, schedules, syllabus and records in one place.

We're building this together. Each of you will be responsible for a part of the application, and everything you build will eventually work together as a single product.

This repository already contains the basic structure, shared components, navigation, database setup and coding conventions. You can start building your assigned feature without setting everything up from scratch.

## Before you start

You are encouraged to use AI tools like ChatGPT, Claude Code, Codex, Cursor or GitHub Copilot throughout this project.

You don't need to know every technology beforehand. You'll pick things up as you build.

However, by the time you finish a feature, you should be able to explain:

- What problem your feature solves.
- How it works behind the scenes.
- Where the data comes from and where it goes.
- What happens when something goes wrong.
- Why you chose a particular approach.

If you're unable to explain something your AI wrote, ask it to teach you.

## 1. Getting started

Install the following on your system:

- [Node.js](https://nodejs.org/) — version 24
- [Git](https://git-scm.com/)
- [VS Code](https://code.visualstudio.com/) or your preferred editor

Open a terminal and run:

```bash
git clone https://github.com/prayas-cwc-iitk/Prayas-App.git
cd Prayas-App
npm ci
npx prisma generate
npm run dev
```

Open **http://localhost:3000** in your browser.

You should see the application with four sections and a development role switcher.

You don't need a database to explore the application or start working on the UI.

### Database setup

If your assigned task requires a database, set up PostgreSQL locally, copy `.env.example` to `.env` and update `DATABASE_URL`.

Then run:

```bash
npx prisma migrate dev
npx prisma db seed
```

You can ask your AI to walk you through this setup.

**Never commit your `.env` file or share database credentials with anyone.**

## 2. Understanding the tech stack

Here's what we're using and why.

| Technology | What it does |
|---|---|
| Next.js | Runs both the frontend and backend of our application |
| React | Builds interactive screens using reusable components |
| TypeScript | Helps catch mistakes while writing code |
| Tailwind CSS | Handles styling and responsive layouts |
| shadcn/ui | Provides reusable components like buttons, forms and dialogs |
| PostgreSQL | Stores application data |
| Prisma | Lets our application communicate with the database |
| Zod | Checks whether incoming data is valid |
| Git & GitHub | Helps us collaborate and track changes |

You don't need to learn all of these before starting. Understand each one as you encounter it.

## 3. How the repository is organised

Everyone works inside the same application. Each feature has its own folder to keep things organised and reduce conflicts.

```text
src/
├── app/                  Pages, routing and backend APIs
├── components/
│   ├── ui/               Reusable UI components
│   ├── layout/           Sidebar, navigation and app shell
│   └── shared/           Common components across features
├── features/
│   ├── _example-notes/   Reference implementation
│   ├── calendar/
│   ├── syllabus/
│   ├── dashboard/
│   └── records/
└── lib/                  Database, authentication and utilities

prisma/                   Database schema and sample data
AGENTS.md                 Coding instructions for AI and contributors
```

Most of your work will happen inside your assigned feature folder, its page and its API routes.

### How a feature actually works

Suppose you're building a feature that allows a volunteer to add a record.

When someone clicks **Save**, several things happen:

```text
User fills out a form
        ↓
Frontend sends a request
        ↓
API receives the request
        ↓
Permissions and input are checked
        ↓
Business logic is applied
        ↓
Prisma saves the data in PostgreSQL
        ↓
The screen updates
```

Your AI might generate all of this in a few minutes. Take some time to understand what each step does.

Every feature follows a similar structure.

| File | Responsibility |
|---|---|
| `components/` | What the user sees and interacts with |
| `schemas.ts` | What valid input looks like |
| `queries.ts` | How data is fetched |
| `service.ts` | What actions are allowed and how they work |
| `route.ts` | How the frontend communicates with the backend |

We've already built a small working example inside [`src/features/_example-notes/`](src/features/_example-notes/).

**Go through this example before building your own feature.** Ask your AI to explain it file by file and trace what happens when a note is created.

## 4. How to work with AI

Open the cloned repository in your AI-enabled editor or coding agent. Make sure it has access to the entire project folder.

The repository contains an [`AGENTS.md`](AGENTS.md) file with our shared coding conventions. Always ask your AI to read it before making changes.

### Step 1 — Understand the project

Start a new conversation with your AI and give it this prompt:

```text
I am a mentee working on the Prayas App project.

Read README.md and AGENTS.md first. Explore the repository,
especially the _example-notes feature.

Explain the following to me in simple terms:

1. How this application is structured.
2. How the frontend, backend and database communicate.
3. What the important files do.
4. How a new feature should be implemented.
5. Which files I should avoid modifying.

Assume I am still learning web development.
Do not make any changes yet.
```

### Step 2 — Plan your assigned task

Once you understand the basics, explain your task to the AI.

```text
My assigned feature is [FEATURE NAME].

Here are the requirements:
[PASTE YOUR ASSIGNED REQUIREMENTS]

Follow the conventions in AGENTS.md and use _example-notes
as the reference implementation.

Before writing any code:

- Explain how you would approach this task.
- Break it into smaller implementation steps.
- List the files you would create or modify and why.
- Identify any missing requirements or edge cases.
- Explain what concepts I will learn while building this.

Wait for me to review the plan.
```

Read the plan. Ask questions. Suggest changes if something doesn't make sense.

### Step 3 — Build incrementally

Avoid asking your AI to build the entire feature in one go. Work through smaller, testable parts.

```text
Implement the first step of our plan.

Follow AGENTS.md and reuse existing components wherever possible.
Keep the implementation simple and within my assigned scope.

After implementing, explain:
- What changed and why.
- How the new code works.
- How I can test it manually.
- What could potentially go wrong.

Do not commit or push anything yet.
```

Repeat this process for the remaining steps.

### Step 4 — Review what you've built

Once your feature is working, ask your AI to review it.

```text
Review my changes against the original requirements and
AGENTS.md.

Check for bugs, missing edge cases, incorrect permissions,
mobile layout issues and unnecessary complexity.

Run lint, typecheck and build.

Explain any problems you find before fixing them.
Finally, give me a walkthrough of the complete feature
and ask me a few questions to test my understanding.
```

You should also test the feature yourself. AI can miss obvious problems that you'll notice within seconds of using the application.

## 5. Testing your feature

Before submitting your work, check the following:

- [ ] The feature works as expected.
- [ ] It works on both mobile and desktop.
- [ ] Empty, loading and error states are handled.
- [ ] Invalid inputs are handled properly.
- [ ] Different user roles have the correct permissions.
- [ ] Existing features still work.
- [ ] You understand the changes you've made.

Use the development role switcher to test the application as a **Volunteer**, **Secretary** and **Manager**.

Run these commands:

```bash
npm run lint
npm run typecheck
npm run build
```

All three should pass before you submit your work.

## 6. Submitting your work

Always create a separate branch for your task before you start making changes.

```bash
git switch main
git pull origin main
git switch -c feature/your-feature-name
```

For example:

```bash
git switch -c feature/calendar-month-view
```

Once you've completed and tested your work:

```bash
git status
git add .
git commit -m "feat: add calendar month view"
git push -u origin feature/calendar-month-view
```

Review the files listed by `git status` before staging them.

Open GitHub and create a **Pull Request (PR)** to `main`.

In your PR, briefly mention:

- What you implemented.
- How it works.
- How you tested it.
- Screenshots of the changes, if applicable.
- Any limitations or unresolved issues.

**Never push directly to `main`.** Your work will be reviewed before it is merged.

## 7. A few ground rules

- Read `AGENTS.md` and make sure your AI follows it.
- Stick to your assigned scope.
- Reuse existing components and follow the established design.
- Discuss changes to shared infrastructure, authentication or the database schema with your mentor first.
- Never use real student or volunteer information for testing.
- Never commit passwords, credentials or API keys.
- Ask for help whenever you're stuck.

## One last thing

There is very little value in spending three hours writing something manually that AI can generate in three minutes.

But there is a lot of value in spending the next thirty minutes understanding what it generated, questioning its decisions, finding its mistakes and making it better.

Throughout this project, you'll learn how to break down problems, design solutions, make technical decisions, debug issues and work with other developers.

That's the part of software engineering we want you to experience.

**Use AI freely. Stay curious. Take ownership of what you build.**
