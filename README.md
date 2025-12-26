# Student Speaking Assessment Report Page

This is a functional prototype of a Student Speaking Assessment Report Page, built with React, Vite, and Node.js. It displays a student's speaking assessment results, including an overall score, skill-wise breakdown, and automated descriptive feedback.

## Project Overview

The goal of this project is to simulate a professional speaking assessment report (similar to IELTS or SpeechAce). It features:
- **Overall Score:** A prominent display of the aggregate score (e.g., 7.0 / 9).
- **Skill-wise Scores:** Detailed breakdown for Pronunciation, Fluency, Vocabulary, and Grammar with visual progress bars.
- **Graphical Representation:** A Radar Chart visualizing the balance of skills.
- **Automated Feedback:** Descriptive feedback generated automatically based on the overall score.

## How to Run in Replit

This project is pre-configured for Replit.

1.  **Start the Application:**
    - The application should start automatically.
    - If not, click the "Run" button or execute `npm run dev` in the shell.
2.  **View the Report:**
    - Open the web view to see the rendered report page.

## Data Storage

For this prototype, the student scores are stored in an **in-memory JavaScript object** on the backend.

- **File Location:** `server/storage.ts`
- **Mechanism:** The `MemStorage` class holds a hardcoded `data` object. This simulates a database for the purpose of this prototype.
- **Modifying Data:** You can edit the values in `server/storage.ts` to see the frontend update (requires server restart).

## Feedback Logic

The feedback is generated automatically on the backend based on the `overallScore`.

- **Location:** `server/storage.ts` (inside `getReport` method)
- **Logic:**
    - **Score ≥ 8.0:** "Excellent performance with strong control."
    - **Score 6.0 - 7.9:** "Good performance with minor inaccuracies."
    - **Score < 6.0:** "Needs improvement."

This logic ensures that the feedback always matches the data being presented.

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, Shadcn UI, Recharts
- **Backend:** Node.js, Express
- **API:** REST (`GET /api/report`)
