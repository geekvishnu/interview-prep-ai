import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [problems, setProblems] = useState([]);
  const [selectedProblem, setSelectedProblem] = useState(null);
  const [code, setCode] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch problems on component load
  useEffect(() => {
    // If running Colab, replace this URL with your ngrok/localtunnel public URL
    axios.get('http://127.0.0.1:8000/problems')
      .then(res => setProblems(res.data))
      .catch(err => console.error("Error fetching problems:", err));
  }, []);

  const handleSelectProblem = (id) => {
    // If running Colab, replace this URL with your ngrok/localtunnel public URL
    axios.get(`http://127.0.0.1:8000/problem/${id}`)
      .then(res => {
        setSelectedProblem(res.data);
        setFeedback(null);
      });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // If running Colab, replace this URL with your ngrok/localtunnel public URL
    axios.post('http://127.0.0.1:8000/submit', {
      problem_id: selectedProblem.id,
      code: code,
      language: 'python'
    })
    .then(res => {
      setFeedback(res.data);
      setLoading(false);
    })
    .catch(err => {
      console.error(err);
      setLoading(false);
    });
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>InterviewPrep AI Dashboard</h1>
      <hr />
      
      <div style={{ display: 'flex', gap: '40px' }}>
        {/* Sidebar: Problem List */}
        <div style={{ width: '30%' }}>
          <h3>Problems</h3>
          <ul>
            {problems.map(p => (
              <li key={p.id} style={{ margin: '10px 0' }}>
                <button onClick={() => handleSelectProblem(p.id)}>
                  {p.title} ({p.difficulty})
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Main Workspace */}
        <div style={{ width: '70%' }}>
          {selectedProblem ? (
            <div>
              <h2>{selectedProblem.title}</h2>
              <p>{selectedProblem.description}</p>
              
              <form onSubmit={handleSubmit}>
                <textarea 
                  rows="10" 
                  style={{ width: '100%', fontFamily: 'monospace', padding: '10px' }}
                  placeholder="Paste your code here..."
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                />
                <br />
                <button type="submit" disabled={loading} style={{ marginTop: '10px', padding: '8px 16px', cursor: 'pointer' }}>
                  {loading ? 'Evaluating...' : 'Submit to AI'}
                </button>
              </form>

              {feedback && (
                <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#f0f0f0', borderRadius: '5px' }}>
                  <h3>AI Feedback</h3>
                  <p><strong>Time Complexity:</strong> {feedback.time_complexity}</p>
                  <p><strong>Space Complexity:</strong> {feedback.space_complexity}</p>
                  <p><strong>Analysis:</strong> {feedback.feedback}</p>
                  <p><strong>Suggestions:</strong> {feedback.suggestions}</p>
                </div>
              )}
            </div>
          ) : (
            <p>Select a problem from the left to start coding.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;