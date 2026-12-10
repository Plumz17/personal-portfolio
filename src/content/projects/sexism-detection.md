---
title: Sexism detection in tweets
tagline: Ten neural networks trained from scratch on English and Spanish tweets, with no pretrained weights allowed. A convolutional one beat the recurrent models and the Transformer.
tier: project
order: 5
disciplines: [ai]
year: '2026'
context: Deep Learning course final project, UGM. Data and task from EXIST 2025.
role: Team member
team: Team of 5
stack: [Python, PyTorch, scikit-learn, PyEvALL]
stats:
  - { value: '10', label: 'architectures compared' }
  - { value: '75%', label: 'best accuracy on the development set' }
  - { value: '0.70', label: 'F1 on the sexist class' }
links:
  - { label: Notebook on Colab, href: 'https://colab.research.google.com/drive/1eCWE1lTvv3-qooIYx2yaNJmc9Fm9iMiq' }
---

## What it is

Two questions about a tweet: is it sexist, and if so, is the sexism direct, reported or judgemental? The data comes from the EXIST 2025 shared task: 6,920 training tweets, 1,038 development tweets and 2,076 test tweets, each labelled by six people.

The course ruled out pretrained models and embeddings. Every word vector starts random, from a vocabulary of 11,045 tokens built on the training set.

## What we built

- **Tweet-aware tokenising**: links and handles become placeholder tokens, and stretched spellings are cut down to two letters.
- **Ten architectures on one embedding layer**: BiLSTM and BiGRU with and without attention, TextCNN, four CNN and recurrent hybrids, and a small Transformer.
- **A two-stage pipeline**: one model decides whether a tweet is sexist, and a second picks the intent only for the tweets it flags.
- **Training against the task's own metric**: class weights, early stopping on ICM and a decision threshold swept per model.

## Results

On the development set, which also drove early stopping and model choice, so read these as optimistic.

| Is it sexist? | ICM-Norm | F1, sexist class |
|---|---|---|
| Always "no" | 0.288 | 0.000 |
| Always "yes" | 0.190 | 0.610 |
| TextCNN | 0.616 | 0.701 |

| What kind? | ICM-Norm | Macro-F1 |
|---|---|---|
| Detector, then always "direct" | 0.426 | 0.335 |
| Detector, then BiLSTM with attention | 0.441 | 0.475 |

Intent was the hard half. Some models learned to answer "direct" for nearly everything and the headline metric barely punished it; macro-F1 is what exposes them.

### It struggles where people disagree

When none of the six annotators saw sexism, the detector agreed 95% of the time. When all six did, 76%. When they split four to two, it was right only 53% of the time.
