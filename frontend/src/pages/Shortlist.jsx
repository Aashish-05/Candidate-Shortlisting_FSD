import React, { useState } from 'react';
import api from '../api/axios';
import { Search, Brain, Filter, CheckCircle } from 'lucide-react';

const Shortlist = () => {
  const [jobReq, setJobReq] = useState({ requiredSkills: '', minExperience: 0 });
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [aiMode, setAiMode] = useState(false);
  const [error, setError] = useState(null);

  const handleMatch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const skillsArray = jobReq.requiredSkills.split(',').map(s => s.trim()).filter(Boolean);
      
      if (aiMode) {
        // First get all candidates to send to AI
        const candidatesRes = await api.get('/candidates');
        const payload = {
          requiredSkills: skillsArray,
          minExperience: Number(jobReq.minExperience),
          candidates: candidatesRes.data
        };
        const res = await api.post('/ai/shortlist', payload);
        setResults(res.data);
      } else {
        const payload = {
          requiredSkills: skillsArray,
          minExperience: Number(jobReq.minExperience)
        };
        const res = await api.post('/match', payload);
        setResults(res.data);
      }
    } catch (err) {
      console.error('Match error:', err);
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const getScoreClass = (score) => {
    if (score >= 80) return 'score-high';
    if (score >= 50) return 'score-medium';
    return 'score-low';
  };

  return (
    <div className="animate-fade-in">
      <div className="glass-card" style={{ marginBottom: '2rem' }}>
        <h2 className="title" style={{ fontSize: '1.5rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Search size={24} color="var(--primary)" /> Job Requirements
        </h2>
        <form onSubmit={handleMatch} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end', flexWrap: 'wrap' }}>
          <div className="form-group" style={{ flex: '2', marginBottom: 0 }}>
            <label>Required Skills (comma separated)</label>
            <input 
              type="text" 
              className="form-control" 
              value={jobReq.requiredSkills}
              onChange={(e) => setJobReq({...jobReq, requiredSkills: e.target.value})}
              placeholder="React, Node.js, AWS"
              required
            />
          </div>
          <div className="form-group" style={{ flex: '1', marginBottom: 0 }}>
            <label>Min. Experience (Yrs)</label>
            <input 
              type="number" 
              className="form-control" 
              value={jobReq.minExperience}
              onChange={(e) => setJobReq({...jobReq, minExperience: e.target.value})}
              min="0"
              step="0.5"
            />
          </div>
          
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', height: '45px' }}>
             <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', color: aiMode ? 'var(--primary)' : 'var(--text-muted)' }}>
                <input 
                  type="checkbox" 
                  checked={aiMode} 
                  onChange={(e) => setAiMode(e.target.checked)}
                  style={{ width: '18px', height: '18px' }}
                />
                <Brain size={18} /> Use AI OpenRouter Match
             </label>
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading} style={{ height: '48px' }}>
            <Filter size={18} /> {loading ? 'Analyzing...' : 'Find Matches'}
          </button>
        </form>
        {error && <div style={{ color: 'var(--danger)', marginTop: '1rem', padding: '0.5rem', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '8px' }}>{error}</div>}
      </div>

      {results.length > 0 && (
        <div className="glass-card">
          <h2 className="title" style={{ fontSize: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <CheckCircle size={24} color="var(--success)" /> Shortlisted Candidates
          </h2>
          <div className="candidate-list">
            {results.map((candidate) => {
               // Normal match score vs AI match score
               const score = aiMode ? candidate.aiScore : candidate.matchScore;
               const formattedScore = score ? Math.round(score) : 0;

               return (
                <div key={candidate._id} className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <h3 style={{ fontSize: '1.4rem', fontWeight: '600', marginBottom: '0.25rem' }}>{candidate.name}</h3>
                      <p style={{ color: 'var(--text-muted)' }}>{candidate.experience} years experience • {candidate.email}</p>
                    </div>
                    <div className={`score-circle ${getScoreClass(formattedScore)}`} title="Match Score">
                      {formattedScore}%
                    </div>
                  </div>
                  
                  <div>
                    <h4 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Candidate Skills:</h4>
                    <div className="skills-container">
                      {candidate.skills.map((skill, idx) => {
                        // highlight matched skills if not in ai mode
                        const isMatched = !aiMode && candidate.matchedSkills && candidate.matchedSkills.some(s => s.toLowerCase() === skill.toLowerCase());
                        return (
                          <span key={idx} className="badge" style={{ 
                            background: isMatched ? 'rgba(16, 185, 129, 0.2)' : '',
                            color: isMatched ? '#34d399' : '',
                            borderColor: isMatched ? 'rgba(16, 185, 129, 0.4)' : ''
                          }}>
                            {skill}
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  {aiMode && candidate.aiRecommendation && (
                    <div className="ai-recommendation">
                      <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--secondary)' }}>
                        <Brain size={16} /> AI Recommendation
                      </h4>
                      <p style={{ fontSize: '0.95rem', lineHeight: '1.5' }}>{candidate.aiRecommendation}</p>
                    </div>
                  )}
                </div>
               );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default Shortlist;
