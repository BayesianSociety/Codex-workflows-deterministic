# Bug Busters Backend

## Setup
```
npm install
npm start
```
Server listens on `PORT` env or 4000.

## API
- `GET /health` returns `{ "status": "ok" }`.
- `GET /scores` returns `{ "scores": [{"name":"...","score":0}, ...] }` with current top 10 sorted descending.
- `POST /scores` accepts JSON body `{ "name": "Player", "score": 12 }`. Name must be non-empty <= 50 chars; score must be a non-negative number. Payload is rounded to nearest integer before storage. On success returns updated `{ "scores": [...] }`.

Scores persist only in memory; server restart resets them. Submissions are trimmed so only the top 10 scores remain.
