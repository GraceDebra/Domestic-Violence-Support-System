import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import RiskAssessment from './pages/RiskAssessment.jsx';
import ChatBot from './pages/ChatBot';
import RiskForms from './pages/RiskForms.jsx';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<RiskAssessment />} />
          <Route path="/chat" element={<ChatBot />} />
          <Route path="/risk" element={<RiskForms />} />
        
        </Routes>
      </div>
    </Router>
  );
}

export default App;