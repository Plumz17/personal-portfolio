---
title: Does the news move the rupiah?
tagline: An NLP study testing whether geopolitical headlines can predict next-day USD/IDR direction. The best model scores 58% on unseen days, barely above always guessing up.
tier: project
order: 3
disciplines: [ai]
year: '2026'
context: Natural Language Processing course, UGM. In progress, stage 3 of 4.
role: Data collection, text representations and final tuning
team: Team of 4
stack: [Python, FinBERT, IndoBERT, RoBERTa, FastText, Qwen2.5, scikit-learn]
share: { mine: 45, total: 78, unit: commits }
stats:
  - { value: '14k', label: 'articles scraped' }
  - { value: '58.4%', label: 'best accuracy on the held-out test set' }
  - { value: '57.9%', label: 'from always guessing up' }
links:
  - { label: Source on GitHub, href: 'https://github.com/Plumz17/nlp-geopolitics-usa' }
credits: Exchange-rate series, temporal alignment, lexicon features, the baseline models, three further experiments (sentence weighting, topics, a CNN) and the error analysis were built by teammates.
status: In progress
---

## The question

Bank Indonesia publishes a reference USD/IDR rate (JISDOR) every trading day. The hypothesis: global geopolitical news carries enough signal to predict whether the rate goes up or down the next day.

## What I built

- **The scraper**: about 14,000 English articles from Google News RSS, collected week by week with checkpoints so a failed run resumes.
- **A second, Indonesian source** scraped from CNBC Indonesia, aligned to the same trading days.
- **A relevance filter** on headline and lead paragraph, with its rules frozen before any model saw the data.
- **Five representation experiments**, each feeding the same two classifiers.
- **The final tuning** of the winner, a gradient-boosted model on per-article FinBERT vectors, across 432 settings.

| Run | Text representation |
|---|---|
| C1 | FastText vectors, reduced with PCA |
| C2 | FinBERT embeddings, CLS and mean pooling |
| C3 | IndoBERT on the Indonesian corpus |
| C4 | RoBERTa embeddings |
| C5 | Per-article event, region and dollar-impact labels from Qwen2.5-3B, zero-shot |

## What the numbers say

The split is by time, the relevance filter was fixed in advance and every run shares the same split.

| On the test set | Directional accuracy |
|---|---|
| Price history only | 50.0% |
| Always guess up | 57.9% |
| Price plus FinBERT news vectors | 58.4% |

The news model beats a coin and sits 8 points above the price-only model, but the 95% interval on that gap still includes zero, and always answering "up" does nearly as well. That is not enough to say the news moves the rupiah. The final stage is hypothesis testing.
