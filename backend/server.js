const express = require('express');
const cors = require('cors');

const PORT = process.env.PORT || 4000;
const MAX_SCORES = 10;
const scores = [];

const app = express();
app.use(cors({ origin: true })); // allow local development origins
app.use(express.json());

const validateScorePayload = (payload = {}) => {
  const { name, score } = payload;

  if (typeof name !== 'string' || !name.trim() || name.trim().length > 50) {
    return 'Name must be a non-empty string up to 50 characters.';
  }

  if (typeof score !== 'number' || !Number.isFinite(score) || score < 0) {
    return 'Score must be a non-negative number.';
  }

  return null;
};

const addScore = (entry) => {
  scores.push(entry);
  scores.sort((a, b) => b.score - a.score);
  if (scores.length > MAX_SCORES) {
    scores.length = MAX_SCORES;
  }
};

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.get('/scores', (_req, res) => {
  res.json({ scores });
});

app.post('/scores', (req, res) => {
  const error = validateScorePayload(req.body);
  if (error) {
    return res.status(400).json({ error });
  }

  const entry = {
    name: req.body.name.trim(),
    score: Math.round(req.body.score)
  };

  addScore(entry);
  res.status(201).json({ scores });
});

app.listen(PORT, () => {
  console.log(`Bug Busters backend running on port ${PORT}`);
});
