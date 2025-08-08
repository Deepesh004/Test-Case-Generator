import React from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: 'center', paddingTop: '100px' }}>
      <h1>Test Case Generator</h1>
      <p>Generate AI-powered test cases from your GitHub code.</p>

      <button
        onClick={() => navigate('/generate')}
        style={{
          marginTop: '20px',
          padding: '10px 20px',
          fontSize: '16px',
          backgroundColor: '#4F46E5',
          color: '#fff',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
        }}
      >
        Get Started
      </button>
    </div>
  );
}

export default Home;