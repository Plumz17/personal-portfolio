---
date: 2026-11-16
repeatable: "true"
triggers:
  - met-dorothy
  - at-home
flags:
---

# Start

| Portrait                 | Dialogue             | Tags    |
| ------------------------ | -------------------- | ------- |
| ![[dorothy_neutral.png]] | What's up? Where to? | #left   |
|                          | The game you're from. → #Go \|go=/work/truths-astray\| <br>Everything Anders has made. → #Go \|go=/archive\| <br>How do I search? → #Search <br>Show all three disciplines. → #Reset \|filter=all\| <br>I met someone in the hall. → #People [met-someone]<br>Guess what I read. → #Read<br>I'm here about KKN. → #KKN<br>Tell me a secret. → #Secret <br>Stop popping up. → #Mute {guide-muted} <br>Nothing much. → #Bye | #choice |

# Go

| Portrait               | Dialogue  | Tags  |
| ---------------------- | --------- | ----- |
| ![[dorothy_happy.png]] | This way~ | #left |

# KKN

| Portrait | Dialogue | Tags |
| --- | --- | --- |
| ![[dorothy_happy.png]] | Ooh, **KKN**! Kuliah Kerja Nyata. UGM packs its students off to go help a community. | #left |
| ![[dorothy_neutral.png]] | Anders can help a team with documents, admin or publication design. | #left |
| ![[dorothy_happy.png]] | Someone who *likes* paperwork! I'd have hired them for Archives~ | #left |
|  | Show me the design work. → #Go \|scroll=graphic-design\| <br>How do I reach Anders? → #Go \|scroll=contact\| <br>Good to know. → #Bye | #choice |

# Search

| Portrait                 | Dialogue                                                                        | Tags  |
| ------------------------ | ------------------------------------------------------------------------------- | ----- |
| ![[dorothy_neutral.png]] | Press **/** or hit the search button up top. Type a name, a language or a tool. | #left |
| ![[dorothy_happy.png]]   | It knows a few commands too. Try typing **help**.                               | #left |

# Reset

| Portrait                 | Dialogue                     | Tags  |
| ------------------------ | ---------------------------- | ----- |
| ![[dorothy_neutral.png]] | All three masks are back on! | #left |

# Mute

| Portrait                 | Dialogue                                          | Tags  |
| ------------------------ | ------------------------------------------------- | ----- |
| ![[dorothy_unhappy.png]] | Hmm… Okay. I'll stay out of the way.              | #left |
| ![[dorothy_happy.png]]   | Type **guide** in search if you change your mind~ | #left |

# Bye

| Portrait               | Dialogue        | Tags  |
| ---------------------- | --------------- | ----- |
| ![[dorothy_happy.png]] | I'll be around~ | #left |

# Secret

| Portrait                 | Dialogue                                                                                         | Tags          |
| ------------------------ | ------------------------------------------------------------------------------------------------ | ------------- |
| ![[dorothy_neutral.png]] | Psst…                                                                                            | #left         |
| ![[dorothy_happy.png]]   | Everyone in the hallway talks. Even the Health Inspector. *Especially* the Health Inspector. <br>Switch every mask off. I've got a line for that. <br>Type **help** in search. It knows more than it lets on. <br>The sprites out there walk at the same speed as in the game. Anders counted the frames. <br>The doors in the hallway are real links. Walk up to one and press **E**. <br>Turn the sound on and flip the masks. The music isn't from my game; it's from Phase Reveal, and each mask brings in its own part. | #left #random |

# People

| Portrait | Dialogue | Tags |
| --- | --- | --- |
| ![[dorothy_happy.png]] | Ooh, gossip! Who? | #left |
|  | Sarah. → #AboutSarah [met-sarah]<br>Wei. → #AboutWei [met-wei]<br>Krishna. → #AboutKrishna [met-krishna]<br>Jenny. → #AboutJenny [met-jenny]<br>All four of them. → #Everyone [met-sarah,met-wei,met-krishna,met-jenny]<br>Never mind. → #Bye | #choice |

# AboutSarah

| Portrait | Dialogue | Tags |
| --- | --- | --- |
| ![[dorothy_neutral.png]] | Sarah runs the floor. If Sarah says read something, read it. | #left |

# AboutWei

| Portrait | Dialogue | Tags |
| --- | --- | --- |
| ![[dorothy_unhappy.png]] | My ears are still ringing. | #left |
| ![[dorothy_neutral.png]] | He asked Archives for a file on **everyone**. I gave him the lunch menu. | #left #requires/wei-suspect |
| ![[dorothy_happy.png]] | He's thrilled with it~ | #left #requires/wei-suspect |

# AboutKrishna

| Portrait | Dialogue | Tags |
| --- | --- | --- |
| ![[dorothy_confused.png]] | Krishna inspected my shelves once. Said the dust was "load-bearing". | #left |

# AboutJenny

| Portrait | Dialogue | Tags |
| --- | --- | --- |
| ![[dorothy_neutral.png]] | Careful what you tell Jenny. | #left |
| ![[dorothy_happy.png]] | Anything you say turns up in a file. Mine, usually~ | #left |

# Everyone

| Portrait | Dialogue | Tags |
| --- | --- | --- |
| ![[dorothy_happy.png]] | You talked to the whole hall? You're practically staff now! | #left |
| ![[dorothy_neutral.png]] | No pay, though. Sorry~ | #left |

# Read

| Portrait | Dialogue | Tags |
| --- | --- | --- |
| ![[dorothy_neutral.png]] | Lemme see your library card… Which one? | #left |
|  | *Truths Astray*. → #ReadTA [seen-truths-astray]<br>*31 Days*. → #Read31 [seen-31-days]<br>*Phase Reveal*. → #ReadPR [seen-phase-reveal]<br>The image detector. → #ReadAI [seen-ai-image-detector]<br>*Situs Tertinggal*. → #ReadST [seen-situs-tertinggal]<br>*SolidCard*. → #ReadSC [seen-solidcard]<br>*Ocean Laundry*. → #ReadOL [seen-ocean-laundry]<br>Nothing yet. → #ReadNone | #choice |

# ReadTA

| Portrait | Dialogue | Tags |
| --- | --- | --- |
| ![[dorothy_happy.png]] | So you know where I live! Writers script every line there in Markdown. Even mine~ | #left |

# Read31

| Portrait | Dialogue | Tags |
| --- | --- | --- |
| ![[dorothy_neutral.png]] | A whole school RPG over one summer. Did Anders sleep? Nothing on file. | #left |

# ReadPR

| Portrait | Dialogue | Tags |
| --- | --- | --- |
| ![[dorothy_happy.png]] | Colour masks that cancel each other out! I tried filing them. They cancelled the folder. | #left |

# ReadAI

| Portrait | Dialogue | Tags |
| --- | --- | --- |
| ![[dorothy_confused.png]] | A thing that spots fake pictures… I'm a drawing. Should I be worried? | #left |

# ReadST

| Portrait | Dialogue | Tags |
| --- | --- | --- |
| ![[dorothy_neutral.png]] | You play the haunted house. I'd like to be a haunted archive, personally. | #left |

# ReadSC

| Portrait | Dialogue | Tags |
| --- | --- | --- |
| ![[dorothy_neutral.png]] | Flashcards with no backend. Everyone keeps their own decks. A filing system with no filing clerk! Rude. | #left |

# ReadOL

| Portrait | Dialogue | Tags |
| --- | --- | --- |
| ![[dorothy_happy.png]] | Laundry pickup and delivery. Could someone collect Wei's coat, while we're at it? | #left |

# ReadNone

| Portrait | Dialogue | Tags |
| --- | --- | --- |
| ![[dorothy_unhappy.png]] | Not one? Hmm… | #left |
| ![[dorothy_happy.png]] | The big ones are under Selected work. Shoo~ | #left |
