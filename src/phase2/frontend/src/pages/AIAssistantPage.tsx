import { useState } from 'react';
import api from '../services/api';

export default function AIAssistantPage() {
  const [jobDescription, setJobDescription] = useState('');
  const [result, setResult] = useState<any>(null);

  const generate = async () => {
    const response = await api.post('/ai/generate', { job_description: jobDescription });
    setResult(response.data);
  };

  return (
    <section>
      <h2>AI Apply Assistant</h2>
      <div className="card form-grid">
        <textarea rows={10} placeholder="Paste job description" value={jobDescription} onChange={(e) => setJobDescription(e.target.value)} />
        <button onClick={generate}>Generate</button>
      </div>
      {result && (
        <div className="grid two">
          <div className="card"><h3>Resume Bullets</h3><textarea rows={10} value={result.resume_bullets.join('\n')} readOnly /></div>
          <div className="card"><h3>Cover Letter</h3><textarea rows={10} value={result.cover_letter} readOnly /></div>
          <div className="card"><h3>Keyword Gaps</h3><ul>{result.missing_keywords.map((k: string) => <li key={k}>{k}</li>)}</ul></div>
          <div className="card"><h3>Interview Prep</h3><ul>{result.interview_questions.map((q: string) => <li key={q}>{q}</li>)}</ul></div>
        </div>
      )}
    </section>
  );
}
