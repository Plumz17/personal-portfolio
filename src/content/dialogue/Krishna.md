---
date: 2026-11-16
repeatable: "true"
triggers:
  - talk-krishna
flags:
  - met-krishna
  - met-someone
---

# Start

| Portrait                   | Dialogue                                                                  | Tags    |
| -------------------------- | ------------------------------------------------------------------------- | ------- |
| ![[krishna_neutral.png]]   | Name's Krishna, Health Inspector.                                         | #right #requires/not-met-krishna |
| ![[krishna_neutral.png]] | You again. Still standing. Good sign. | #right #requires/met-krishna |
| ![[krishna_confused.png]]  | You're checkin' if this guy's work is the real deal, huh? Smart.          | #right  |
| ![[krishna_happy.png]]     | He built a thing that checks if a picture's real. Inspector to inspector, I respect that. | #right  |
|                            | Show me the image detector. → #Go \|go=/work/ai-image-detector\| <br>Show me all the AI work. → #AI \|filter=ai\| <br>Inspect me. → #Inspect <br>Sarah's never seen your badge. → #Badge [met-sarah]<br>Wei says you did his desk. → #Desk [met-wei]<br>Jenny wants a word. → #Jenny [met-jenny]<br>I looked at your favourite app. → #Seen [seen-ai-image-detector]<br>I'll pass. → #Bye | #choice |

# AI

| Portrait                 | Dialogue                                                 | Tags   |
| ------------------------ | -------------------------------------------------------- | ------ |
| ![[krishna_neutral.png]] | Done. Only the AI stuff's showin' now. **3** undoes it.  | #right |

# Go

| Portrait               | Dialogue                     | Tags   |
| ---------------------- | ---------------------------- | ------ |
| ![[krishna_happy.png]] | Keep fighting the good fight. | #right |

# Bye

| Portrait                  | Dialogue                | Tags   |
| ------------------------- | ----------------------- | ------ |
| ![[krishna_confused.png]] | Suit yourself.          | #right |

# Inspect

| Portrait                  | Dialogue                                                                                     | Tags            |
| ------------------------- | -------------------------------------------------------------------------------------------- | --------------- |
| ![[krishna_confused.png]] | Hold still.                                                                                  | #right          |
| ![[krishna_neutral.png]]  | Hands, clean. Shoes, questionable. You pass. Barely. <br>You've been scrollin' a while. Drink some water. That's an order. <br>No violations. Rare. Don't let it go to your head. <br>Hmm. Ninety-six percent sure you're real. Fifty if you've been saved as a JPEG. | #right #random |

# Badge

| Portrait | Dialogue | Tags |
| --- | --- | --- |
| ![[krishna_confused.png]] | Badge is bein' cleaned. | #right |
| ![[krishna_neutral.png]] | Hygiene. | #right |

# Desk

| Portrait | Dialogue | Tags |
| --- | --- | --- |
| ![[krishna_neutral.png]] | Three mugs. One of 'em had a civilisation in it. | #right |
| ![[krishna_confused.png]] | I've closed places for less. | #right |

# Jenny

| Portrait | Dialogue | Tags |
| --- | --- | --- |
| ![[krishna_confused.png]] | Tell Jenny I'm out. Inspectin'. Somewhere else. | #right |

# Seen

| Portrait | Dialogue | Tags |
| --- | --- | --- |
| ![[krishna_happy.png]] | Then you know. Check the picture before you believe it. | #right |
| ![[krishna_neutral.png]] | Check the leftovers too, while you're at it. | #right |
