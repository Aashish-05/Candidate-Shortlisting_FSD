import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { PlusCircle, Briefcase, User, Users, Mail, Code } from 'lucide-react';

const AddCandidate = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    skills: '',
    experience: 0,
    bio: ''
  });
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchCandidates = async () => {
    try {
      const res = await api.get('/candidates');
      setCandidates(res.data);
    } catch (error) {
      console.error('Error fetching candidates:', error);
    }
  };

  useEffect(() => {
    fetchCandidates();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        ...formData,
        skills: formData.skills.split(',').map(s => s.trim()).filter(Boolean),
        experience: Number(formData.experience)
      };
      await api.post('/candidates', payload);
      setFormData({ name: '', email: '', skills: '', experience: 0, bio: '' });
      fetchCandidates();
    } catch (error) {
      console.error('Error adding candidate:', error);
      alert('Failed to add candidate');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="grid grid-cols-2 animate-fade-in">
      <div className="glass-card">
        <h2 className="title" style={{ fontSize: '1.5rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <User size={24} color="var(--primary)" /> Add New Candidate
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label><User size={14} style={{display: 'inline', marginRight: '4px'}}/> Full Name</label>
            <input 
              type="text" 
              name="name" 
              value={formData.name} 
              onChange={handleChange} 
              className="form-control" 
              required 
              placeholder="e.g. Rahul Sharma"
            />
          </div>
          <div className="form-group">
            <label><Mail size={14} style={{display: 'inline', marginRight: '4px'}}/> Email Address</label>
            <input 
              type="email" 
              name="email" 
              value={formData.email} 
              onChange={handleChange} 
              className="form-control" 
              required 
              placeholder="rahul@example.com"
            />
          </div>
          <div className="form-group">
            <label><Code size={14} style={{display: 'inline', marginRight: '4px'}}/> Skills (comma separated)</label>
            <input 
              type="text" 
              name="skills" 
              value={formData.skills} 
              onChange={handleChange} 
              className="form-control" 
              required 
              placeholder="React, Node.js, MongoDB"
            />
          </div>
          <div className="form-group">
            <label><Briefcase size={14} style={{display: 'inline', marginRight: '4px'}}/> Experience (Years)</label>
            <input 
              type="number" 
              name="experience" 
              value={formData.experience} 
              onChange={handleChange} 
              className="form-control" 
              min="0"
              step="0.5"
              required 
            />
          </div>
          <div className="form-group">
            <label>Bio / Projects (Optional)</label>
            <textarea 
              name="bio" 
              value={formData.bio} 
              onChange={handleChange} 
              className="form-control" 
              rows="3"
              placeholder="Tell us about past projects..."
            ></textarea>
          </div>
          <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%' }}>
            <PlusCircle size={18} /> {loading ? 'Adding...' : 'Add Candidate'}
          </button>
        </form>
      </div>

      <div className="glass-card">
        <h2 className="title" style={{ fontSize: '1.5rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Users size={24} color="var(--secondary)" /> Candidate Database
        </h2>
        <div className="candidate-list" style={{ maxHeight: '600px', overflowY: 'auto', paddingRight: '10px' }}>
          {candidates.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>No candidates found in database.</p>
          ) : (
            candidates.map(candidate => (
              <div key={candidate._id} className="glass-card" style={{ padding: '1.25rem', border: '1px solid rgba(255,255,255,0.05)' }}>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.25rem' }}>{candidate.name}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                  {candidate.experience} years experience • {candidate.email}
                </p>
                <div className="skills-container">
                  {candidate.skills.map((skill, idx) => (
                    <span key={idx} className="badge">{skill}</span>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default AddCandidate;
