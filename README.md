# Smart Note Tagger

A small full-stack feature: paste a note, get 1–3 relevant tags generated automatically.

Built as a timed practice exercise simulating an "AI-native" engineering assessment — the brief was to build a tagging feature end-to-end (frontend + backend), use AI tools intentionally along the way, and be ready to explain the reasoning behind each decision afterward.

## Stack

- **Frontend:** React (Vite)
- **Backend:** Node.js + Express

## How it works

1. User types or pastes a note into a textarea and clicks **Generate Tags**.
2. The frontend sends the note text to the backend via `POST /api/tag`.
3. The backend extracts tags using a simple heuristic:
   - Lowercase the text and strip punctuation
   - Split into words
   - Remove common stopwords (the, and, is, etc.) and very short words
   - Count word frequency
   - Return the top 1–3 most frequent remaining words as tags
4. The frontend displays the returned tags as chips below the button.

Empty input is rejected both client-side (before the request is sent) and server-side (with a `400` response), and the button shows a loading state while waiting on the request.

## Project structure

```
Smart-Note-Tagger/
├── backend/
│   ├── server.js       # Express server + /api/tag endpoint + tagging logic
│   └── package.json
├── frontend/
│   ├── src/
│   │   └── App.jsx     # React UI: textarea, button, tag chips
│   └── package.json
└── README.md
```

## Running it locally

You need two terminals running at the same time.

**Terminal 1 — backend:**
```bash
cd backend
npm install
node server.js
```
Server starts on `http://localhost:4000`.

**Terminal 2 — frontend:**
```bash
cd frontend
npm install
npm run dev
```
App opens on `http://localhost:5173`.

Open the frontend URL in your browser, type a note, and click **Generate Tags**.

## Testing the API directly

PowerShell:
```powershell
Invoke-WebRequest -Uri http://localhost:4000/api/tag -Method POST -ContentType "application/json" -Body '{"text":"I need to plan the marketing strategy for the product launch next quarter"}' -UseBasicParsing
```

bash/curl:
```bash
curl -X POST http://localhost:4000/api/tag \
  -H "Content-Type: application/json" \
  -d '{"text":"I need to plan the marketing strategy for the product launch next quarter"}'
```

Expected response shape:
```json
{ "tags": ["marketing", "strategy", "product"] }
```

## Design notes / reasoning

**What was delegated to AI vs. done independently:** boilerplate (Express setup, fetch wiring, basic JSX structure) was AI-assisted since these are well-established patterns. The tagging logic itself (stopword filtering, frequency ranking) and the decision to validate empty input on both the client and server were deliberate choices made and verified independently.

**Tradeoff made under time pressure:** chose a heuristic word-frequency approach over calling a real LLM API. This kept the feature dependency-free, free to run, and impossible to fail on network/API issues — at the cost of "smarter" tag selection (e.g. it can't recognize synonyms or themes, only literal word frequency).

**What would be improved with more time:**
- Replace the heuristic with a real LLM call (prompt: "extract 1–3 short tags for this note"), keeping the heuristic as a fallback if the API call fails or times out.
- Expand the stopword list to catch generic verbs (e.g. "need", "plan") that currently slip through.
- Add deduping/stemming so plurals or close variants don't count as separate words.
- Add a basic loading skeleton/animation and disable the textarea while a request is in flight, not just the button.