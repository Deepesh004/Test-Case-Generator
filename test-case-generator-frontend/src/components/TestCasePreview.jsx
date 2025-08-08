import React, { useState } from 'react';

const TestCasePreview = ({ testCase }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!testCase) return null;

  return (
    <div className="test-case-preview">
      <div 
        className="test-case-header"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <h4>{testCase.title}</h4>
        <span className="expand-icon">{isExpanded ? '−' : '+'}</span>
      </div>
      
      {isExpanded && (
        <div className="test-case-details">
          <div className="test-case-section">
            <h5>Description:</h5>
            <p>{testCase.description}</p>
          </div>
          
          <div className="test-case-section">
            <h5>Test Steps:</h5>
            <ol>
              {testCase.steps.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>
          </div>
          
          <div className="test-case-section">
            <h5>Expected Result:</h5>
            <p>{testCase.expectedResult}</p>
          </div>
          
          <div className="test-case-section">
            <h5>Priority:</h5>
            <span className={`priority-badge priority-${testCase.priority}`}>
              {testCase.priority}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default TestCasePreview;
