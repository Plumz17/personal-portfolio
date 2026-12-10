---
title: SolidCard
tagline: A flashcard app with no backend. Every deck lives in the user's own Solid Pod, and sharing means letting someone copy from yours.
tier: flagship
order: 7
disciplines: [software]
year: '2026'
context: Platform-based Software Development course, UGM
role: Front end, project setup and deployment
team: Team of 2
stack: [React, Vite, Solid Pods, RDF, GitHub Actions]
share: { mine: 27, total: 40, unit: commits }
links:
  - { label: Live app, href: 'https://plumz17.github.io/solid-cards/' }
  - { label: Source on GitHub, href: 'https://github.com/Plumz17/solid-cards' }
credits: Solid authentication, pod reads and writes, deck cloning, deck caching and image upload by a teammate.
cover: ../../assets/shots/solidcard/cover.png
coverAlt: 'SolidCard’s deck list: six flashcard decks, each with Edit and Study buttons, filled with sample data.'
gallery:
  - src: ../../assets/shots/solidcard/study.png
    alt: 'Study mode with a card turned over to its answer, and the Again and Got it buttons below.'
    caption: 'Study mode, with a sample deck.'
    beside: What I built
status: Deployed
hook: No server, no database
feature: pair
---

## What it is

Solid is a web standard where your data sits in a personal store you control and apps ask permission to use it. SolidCard has no server and no database of its own: the browser talks straight to each user's pod.

A deck is a folder in the pod containing a Turtle file that uses schema.org terms. Anyone with a link can preview a public deck and clone it into their own pod, and the clone records where it came from. Nobody ever gets write access to someone else's deck. You can also follow people by their WebID and browse the decks they have made public.

## What I built

- **Project scaffolding** and a GitHub Actions workflow that builds and publishes to GitHub Pages on every push.
- **The React app shell**, base styles, and the deck list and deck editor screens.
- **The friends list**: follow another pod by WebID and see its public decks.
- **Study mode setup**: shuffled or in order, a card limit per round, a stopwatch and background music looped without a gap through Web Audio.
- **The mobile layout**, the deck grid and a rework of the stylesheet.
- Error handling and a round of bug fixes across the app.
