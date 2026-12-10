---
title: Unit testing a terminal timer
tagline: The open-source countdown timer termdown had no tests. Guessing at bad input found that minus five seconds displays as almost a year.
tier: project
order: 14
disciplines: [software]
year: '2026'
context: Software Quality Assurance course, UGM
role: Tests for the time formatting functions
team: Team of 3
stack: [Python, pytest]
stats:
  - { value: '87', label: 'formatting test cases, my part' }
  - { value: '122', label: 'test cases from the team' }
links:
  - { label: Fork on GitHub, href: 'https://github.com/Plumz17/termdown-fork' }
credits: termdown is by trehn, under GPL-3.0. Teammates tested the text normalisation and time parsing functions.
---

## What it is

termdown draws a countdown or stopwatch in large ASCII figures in the terminal. We forked it and wrote the first tests for three of its units.

## What I built

Tests for the two functions that turn a number of seconds into what you see on screen, `format_seconds` and `format_seconds_alt`, designed four ways:

- **Decision coverage**: every branch taken both ways.
- **Equivalence partitioning**: one value for each kind of input, from negative numbers to years.
- **Boundary value analysis**: either side of each minute, hour, day and year edge.
- **Error guessing**: input nobody should pass, such as `None`, infinity and negative numbers.

## The bug

| Call | Result |
|---|---|
| `format_seconds(-5)` | `-5` |
| `format_seconds_alt(-5)` | `365:05:59:55` |

Python's `%` returns a positive remainder for a negative number, so the second function wraps -5 seconds round to just under a year. Only error guessing caught it; the three systematic techniques all passed.
