---
title: Testing a room booking app
tagline: Students rated it well above average for usability, yet only three in five could find a free time slot or book it correctly.
tier: project
order: 15
disciplines: [software]
year: '2026'
context: Software Quality Assurance course, UGM
role: Black-box and usability testing
team: Team of 3
stack: [Black-box testing, Usability testing, SEQ, SUS]
stats:
  - { value: '88', label: 'black-box test cases' }
  - { value: '83', label: 'usability score, against a benchmark of 68' }
  - { value: '60%', label: 'completed the availability and booking tasks' }
---

## What it is

StudySpace is a web app, supplied by the course, for students to book study rooms. We tested it twice: first against its requirements, then by watching people use it.

## The usability study

Five students who had never seen the app worked through six tasks while thinking aloud. I ran two of the sessions and took notes in a third.

| Task | Completed |
|---|---|
| Find a suitable room | 100% |
| Check when it is free | 60% |
| Book it | 60% |
| Find, cancel and reschedule bookings | 100% |

### What the score hid

- **"Reserved Intervals" confused three of the five.** It lists booked times, and people were unsure or read it as free time. We proposed a plainer heading and a one-day timeline showing booked and free blocks.
- **Entering a time tripped up three.** Availability uses a 24-hour clock while the booking form asks for AM or PM. We proposed one format throughout, or a list of half-hour slots.

## The requirement tests

We wrote down 22 requirements and ran 88 cases across 14 features, for both students and staff. 86 passed. The two failures were the same fault in two places: a made-up room or booking ID in the address returned a server error instead of "not found".
