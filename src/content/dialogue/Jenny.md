---
date: 2026-11-16
repeatable: "true"
triggers:
  - talk-jenny
flags:
  - met-jenny
  - met-someone
---

# Start

| Portrait                    | Dialogue                                                                  | Tags    |
| --------------------------- | ------------------------------------------------------------------------- | ------- |
| ![[jenny_neutral.png\|???]] | …                                                                         | #right #requires/not-met-jenny |
| ![[jenny_happy.png]] | Back for more of the file? Good. | #right #requires/met-jenny |
| ![[jenny_neutral.png]]      | Name's Jenny. Jenny Huang.                                                | #right #requires/not-met-jenny |
| ![[jenny_confused.png]] | You're digging into Anders, huh? | #right #requires/not-met-wei |
| ![[jenny_confused.png]]     | Wei said some interesting things about you… You're digging into Anders, huh? | #right #requires/met-wei |
| ![[jenny_happy.png]]        | Hehe. If you want the full file, it's all at the end of the hall.         | #right  |
|                             | Who is he, then? → #Go \|scroll=about\| <br>How do I reach him? → #Go \|scroll=contact\| <br>Show me everything he's made. → #Go \|go=/archive\| <br>What did Wei say? → #Wei [met-wei] <br>What do you make of Sarah? → #Sarah [met-sarah]<br>Krishna's avoiding you. → #Krishna [met-krishna]<br>I read the tower defence one. → #Ghosts [seen-situs-tertinggal]<br>I saw the masks game. → #Masks [seen-phase-reveal]<br>No more! Go! → #Bye | #choice |

# Go

| Portrait               | Dialogue                  | Tags   |
| ---------------------- | ------------------------- | ------ |
| ![[jenny_happy.png]]   | Questioned him thoroughly. I like that. | #right |

# Bye

| Portrait                 | Dialogue   | Tags   |
| ------------------------ | ---------- | ------ |
| ![[jenny_neutral.png]]   | Anyway…    | #right |

# Wei

| Portrait                | Dialogue                                                                        | Tags                          |
| ----------------------- | ------------------------------------------------------------------------------- | ----------------------------- |
| ![[jenny_happy.png]]    | That you walked up and asked if you were a suspect. Who *does* that?            | #right #requires/wei-suspect  |
| ![[jenny_neutral.png]]  | That you're a suspect. Don't take it personally. He says it to everyone.        | #right #requires/not-wei-suspect |
| ![[jenny_confused.png]] | He said it to the coffee machine yesterday.                                     | #right                        |

# Sarah

| Portrait | Dialogue | Tags |
| --- | --- | --- |
| ![[jenny_neutral.png]] | Runs the floor. Knows where everything is. Says nothing about any of it. | #right |
| ![[jenny_happy.png]] | Suspiciously competent. | #right |

# Krishna

| Portrait | Dialogue | Tags |
| --- | --- | --- |
| ![[jenny_happy.png]] | Avoiding me? That's a story already. | #right |

# Ghosts

| Portrait | Dialogue | Tags |
| --- | --- | --- |
| ![[jenny_happy.png]] | You're the haunted house and the ghost hunters are the problem. Finally, the other side of the story. | #right |

# Masks

| Portrait | Dialogue | Tags |
| --- | --- | --- |
| ![[jenny_neutral.png]] | Made in 48 hours and took Jury's choice at Global Game Jam Solo. I checked. | #right |
