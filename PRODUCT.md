# Product Specifications

## Purpose

Faker Spotter is an interactive online toolkit that teaches students how to identify and protect themselves from fake news on the internet. A secondary school cyberwellness team built it for the National Cyberwellness Advocacy Challenge 2021, where it won a Silver award.

## Users

- Students learning to spot misinformation online.

## Core Features

- **Home**: The home page starts a new player at the rules and sends a returning one to the first incomplete room, even one they left partway.
- **Introduction**: The play page renders [`public/assets/intro.md`](public/assets/intro.md), the rooms with their status, and the awards. It resumes the player at the first incomplete room.
- **Room 1**: Players decide whether a statement is a fact or an opinion. The room is worth up to 300 points over 10 questions.
- **Room 2**: Players judge whether a headline is true or fake. The room is worth up to 200 points over 5 questions.
- **Room 3**: Players judge whether a news article with an image is real or fake. The room is worth up to 500 points over 5 questions.
- **Scoring**: Each wrong answer deducts a random number of points from the room total. A room ends when the player answers enough questions correctly or the room total drops below 100, and the remaining points are added to the score. See [`src/lib/rooms.ts`](src/lib/rooms.ts).
- **Feedback**: Each answer keeps its question on screen with the right answer, the points lost, and an explanation, until the player moves on. A room shows every question before one returns. A warning appears once a wrong answer could end the room.
- **Review**: A finished room lists the questions that the player missed, with their answers.
- **Resuming**: A room continues where the player left it after a reload or a visit to another page. An answered question stays answered.
- **Awards**: The finish page shows an award based on the total score, from Cyberwellness Novice to Cyberwellness Arcane Champion, and the score that the next one takes. See [`src/lib/awards.ts`](src/lib/awards.ts). Players can reset their progress, after confirming, and play again.
- **Tips**: Each room shows a random cyberwellness tip from [`public/database/tips.json`](public/database/tips.json).
- **About**: The about page renders [`public/assets/about.md`](public/assets/about.md).

## Scope

- The game runs entirely in the browser. Progress and score are stored in `localStorage` per device. If the browser blocks storage, they last until the page closes.
- There are no accounts, leaderboards, or server-side storage.
- Rooms must be completed in order, and each room can be completed only once per playthrough.
