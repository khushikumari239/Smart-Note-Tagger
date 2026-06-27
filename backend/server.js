const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json()); // lets us read JSON request bodies

app.get('/', (req, res) => res.send('Server is running'));

const PORT = 4000;

const STOPWORDS = new Set([
  'the','a','an','and','or','but','is','are','was','were','to','of',
  'in','on','for','with','this','that','it','as','at','by','be','i'
]);

function extractTags(text) {
  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')   // strip punctuation
    .split(/\s+/)
    .filter(w => w.length > 2 && !STOPWORDS.has(w));

  const freq = {};
  words.forEach(w => freq[w] = (freq[w] || 0) + 1);

  return Object.entries(freq)
    .sort((a, b) => b[1] - a[1])  // most frequent first
    .slice(0, 3)
    .map(([word]) => word);
}

app.post('/api/tag', (req, res) => {
  const { text } = req.body;

  if (!text || !text.trim()) {
    return res.status(400).json({ error: 'Text is required' });
  }

  const tags = extractTags(text);
  res.json({ tags });
});
app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));