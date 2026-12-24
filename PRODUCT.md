# Product Specifications

## Purpose

Faker Spotter teaches students how to identify and protect themselves from fake news on the internet. A secondary school cyberwellness team built it for the National Cyberwellness Advocacy Challenge 2021, where it won a Silver award.

## Users

- Students learning to spot misinformation online.

## Core Features

- **Home**: The home page starts a new player at the rules and sends a returning one to the first incomplete room, even one they left partway.
- **Rooms**: Players tell facts from opinions in Room 1, true from fake headlines in Room 2, and real from fake news articles in Room 3. The rooms are worth 300, 200, and 500 points and take 10, 5, and 5 correct answers.
- **Scoring**: Each wrong answer deducts a random number of points from the room. A room ends when the player has enough correct answers or its points drop below 100, and the remaining points are added to the score.
- **Feedback**: Each answer keeps its question on screen with the right answer, the points lost, and an explanation, until the player moves on. A room shows every question before one returns. A warning appears once a wrong answer could end the room.
- **Review**: A finished room lists the questions that the player missed, with their answers.
- **Resuming**: A room continues where the player left it after a reload or a visit to another page. An answered question stays answered.
- **Awards**: The finish page shows an award based on the total score, from Cyberwellness Novice to Cyberwellness Arcane Champion, and the score that the next one takes. Players can reset their progress, after confirming, and play again.
- **Tips**: Each room shows a random cyberwellness tip.

## Scope

- Progress and score are stored in the browser, per device. If the browser blocks storage, they last until the page closes.
- There are no accounts, leaderboards, or server-side storage.
- Rooms must be completed in order, and each room can be completed only once per playthrough.
