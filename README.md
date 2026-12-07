# Hanyu · 汉语

A Mandarin Chinese learning app, styled like rice paper, ink and red seals.
It runs entirely in the browser and is hosted on GitHub Pages.

## Features

- **学 Learn**: swipeable flashcards in three tracks: Words (字词), Phrases (句子) and Q&A (问答), across 10 themed lessons.
- **说 Talk**: branching conversations (tea house, taxi, night market, restaurant…). Pick the right reply, get hints for mistakes, and earn stars.
- **练 Practice**: mixed quizzes per lesson (meaning, pick-the-hanzi, listening), a **tone trainer**, and a review quiz built from everything you've learned.
- **复 Review**: searchable list of learned items with audio.
- **我 Me**: streak, progress, dark "ink" theme, tone colours, pinyin toggle and speaking speed.

Characters and pinyin are coloured by tone (1 red · 2 orange · 3 green · 4 blue · neutral grey).
Audio uses the device's built-in Mandarin voice through the Web Speech API. Progress is saved in `localStorage`.

## Development

```sh
npm install
npm run dev
```

Pushing to `main` builds the app and deploys it to GitHub Pages (`.github/workflows/deploy.yml`).
