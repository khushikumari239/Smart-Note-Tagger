import { useState } from 'react';

function App() {
  const [text, setText] = useState('');
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleGenerate() {
    setError('');
    if (!text.trim()) {
      setError('Please enter some note text first.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('http://localhost:4000/api/tag', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });
      const data = await res.json();
      setTags(data.tags || []);
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ maxWidth: 500, margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h2>Smart Note Tagger</h2>
      <textarea
        rows={6}
        style={{ width: '100%' }}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste your note here..."
      />
      <button onClick={handleGenerate} disabled={loading} style={{ marginTop: 10 }}>
        {loading ? 'Generating...' : 'Generate Tags'}
      </button>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <div style={{ marginTop: 16 }}>
        {tags.map((tag) => (
          <span
            key={tag}
            style={{
              display: 'inline-block',
              background: '#eee',
              borderRadius: 12,
              padding: '4px 12px',
              marginRight: 8,
              marginBottom: 8,
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export default App;