---
date: 2026-11-16
repeatable: "true"
triggers:
  - talk-sarah
flags:
  - met-sarah
  - met-someone
---

# Start

| Portrait               | Dialogue                                                                | Tags    |
| ---------------------- | ----------------------------------------------------------------------- | ------- |
| ![[sarah_happy.png]]   | Need a break? You look like you're on a tour.                           | #right #requires/not-met-sarah |
| ![[sarah_happy.png]] | Back again? The tour's going well, then. | #right #requires/met-sarah |
| ![[sarah_happy.png]] | I heard you got through all five big ones. That's more than some of my staff read. | #right #requires/finished-tour |
| ![[sarah_neutral.png]] | Sarah. I run the floor. If you only have five minutes, I'd read the big projects first. | #right  |
|                        | Show me the big projects. → #Go \|scroll=work\| <br>What's the biggest one? → #Biggest <br>Can I have a job? → #Job <br>Wei yelled at me. → #Wei [met-wei]<br>Is Krishna really an inspector? → #Krishna [met-krishna]<br>Jenny's asking questions. → #Jenny [met-jenny]<br>I read about *31 Days*. → #Days [seen-31-days]<br>I'm just walking around. → #Bye | #choice |

# Biggest

| Portrait               | Dialogue                                                                      | Tags   |
| ---------------------- | ----------------------------------------------------------------------------- | ------ |
| ![[sarah_neutral.png]] | The one we're standing in. Most of what you hear in this hall runs on his dialogue system. | #right |
|                        | Take me there. → #Go \|go=/work/truths-astray\| <br>Maybe later. → #Bye        | #choice |

# Go

| Portrait             | Dialogue          | Tags   |
| -------------------- | ----------------- | ------ |
| ![[sarah_happy.png]] | A job's a job. Go. | #right |

# Bye

| Portrait               | Dialogue                                 | Tags   |
| ---------------------- | ---------------------------------------- | ------ |
| ![[sarah_neutral.png]] | Don't worry about it so much. Look around. | #right |

# Job

| Portrait               | Dialogue                                                                               | Tags   |
| ---------------------- | -------------------------------------------------------------------------------------- | ------ |
| ![[sarah_happy.png]]   | Sure. Whenever you're ready for your training, just go to either the **Terminal** or the **Pinboard**. | #right |
| ![[sarah_confused.png]] | …Hang on. You don't work here.                                                        | #right |
| ![[sarah_neutral.png]] | Tell you what. Anders is the one looking for work. Read his stuff and hire *him*.      | #right |
|                        | Fair. Show me his work. → #Go \|scroll=work\| <br>I'll find the Terminal myself. → #Bye | #choice |

# Wei

| Portrait | Dialogue | Tags |
| --- | --- | --- |
| ![[sarah_neutral.png]] | Wei yells at everyone. The plants have stopped taking it personally. | #right |
| ![[sarah_confused.png]] | Did he ask if you were a suspect, or did *you* ask him? | #right #requires/wei-suspect |
| ![[sarah_neutral.png]] | Never ask him that. You'll be here all day. | #right #requires/wei-suspect |

# Krishna

| Portrait | Dialogue | Tags |
| --- | --- | --- |
| ![[sarah_confused.png]] | Krishna says so. I've never seen a badge. | #right |
| ![[sarah_happy.png]] | I just keep the floor clean. Costs less than arguing. | #right |

# Jenny

| Portrait | Dialogue | Tags |
| --- | --- | --- |
| ![[sarah_neutral.png]] | Jenny asks everybody things. Answer short and keep walking. | #right |

# Days

| Portrait | Dialogue | Tags |
| --- | --- | --- |
| ![[sarah_happy.png]] | Built almost single-handed, over one summer. I can't get a rota done in that long. | #right |
