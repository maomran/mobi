# Mobi · 墨笔

*Mobi* (墨笔, mòbǐ) means "ink brush". A Mandarin Chinese learning app, styled like rice paper, ink and red seals.
It runs entirely in the browser and is hosted on GitHub Pages.

## Features

- **学 Learn**: swipeable study cards showing Chinese, pinyin and English together, in three tracks: Words (字词), Phrases (句子) and Q&A (问答), across 10 themed lessons. Tap any character to hear it. Every card has a picture, and Q&A cards show two animated people asking and answering.
- **说 Talk**: animated conversations with full-body characters that walk in, talk, gesture and react, in animated scenes (classroom, tea house, a taxi ride through the city, night market, dumpling restaurant); animated picture stories (故事) with moving characters, scenery and comprehension questions, plus branching conversations (tea house, taxi, night market, restaurant…). Pick the right reply, get hints for mistakes, and earn stars.
- **练 Practice**: per-lesson quizzes, either multiple choice (meaning, pick-the-hanzi, listening) or flip-card recall, a **tone trainer**, and a review quiz built from everything you've learned.
- **复 Review**: searchable list of learned items with audio.
- **我 Me**: streak, progress, dark "ink" theme, tone colours, pinyin toggle and speaking speed.

Characters and pinyin are coloured by tone (1 red · 2 orange · 3 green · 4 blue · neutral grey).
Audio uses the device's built-in Mandarin voice (Web Speech API). On iPhone/iPad it prefers Apple's Mandarin voices: download *Tingting (Enhanced)* or *Lilian (Premium)* under Settings → Accessibility → Spoken Content → Voices → Chinese (China mainland). You can also add the app to your Home Screen. Progress is saved in `localStorage`.

## Development

```sh
npm install
npm run dev
```

Pushing to `main` builds the app and deploys it to GitHub Pages (`.github/workflows/deploy.yml`).
