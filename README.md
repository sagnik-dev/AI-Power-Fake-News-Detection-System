# TruthGuard AI - Fake News Detection

A browser-based fake news detection web app powered by Google Gemini.

This project lets users paste a news claim and get:
- `REAL` or `FAKE` prediction
- Confidence score (`0-100%`)
- Risk level (`LOW`, `MEDIUM`, `HIGH`)
- Short reasoning summary

## Project Files

- `index.html` - Main page structure and sections
- `style.css` - UI styling and animations
- `script.js` - Gemini API integration and result parsing

## Features

- AI classification using Gemini 2.0 Flash
- Confidence and risk-level output
- JSON-constrained prompting for cleaner responses
- Retry logic for temporary API errors (`429`, `503`, overload)
- No backend required (runs directly in browser)

## Requirements

- A modern browser (Chrome, Edge, Firefox)
- Google Gemini API key

## Setup

1. Open `script.js`.
2. Find this line:

```js
const API_KEY = "";  // <-- put your REAL key here
```

3. Paste your Gemini API key between the quotes.
4. Save the file.

## Run the Project

1. Open `index.html` in your browser.
2. Paste a news statement in the text area.
3. Click **Analyze News**.
4. Review prediction, confidence, risk level, and explanation.

## How It Works

1. User input is collected from the text box.
2. The app sends a structured prompt to Gemini (`models/gemini-2.0-flash`).
3. Gemini returns JSON output.
4. The app parses and displays:
   - `prediction`
   - `confidence`
   - `risk_level`
   - `reason`

## Important Notes

- Keep your API key private. Do not publish it in public repositories.
- This is an educational/demo project and should not be the only source of truth.
- Always verify important claims with trusted news sources.

## Possible Improvements

- Move API calls to a secure backend
- Add claim/source URL validation
- Store analysis history
- Add export/report feature
- Add multilingual support

## License

Use for learning and academic/demo purposes.
