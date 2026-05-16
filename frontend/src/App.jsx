import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import AddCandidate from './pages/AddCandidate';
import Shortlist from './pages/Shortlist';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <Routes>
          <Route path="/" element={<AddCandidate />} />
          <Route path="/shortlist" element={<Shortlist />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
