import React, { useState } from 'react';

const ExportOptions = ({ testCode, testSummaries }) => {
  const [exportFormat, setExportFormat] = useState('javascript');
  const [includeComments, setIncludeComments] = useState(true);

  const handleExport = () => {
    const timestamp = new Date().toISOString().split('T')[0];
    
    if (exportFormat === 'json') {
      const data = {
        generatedAt: new Date().toISOString(),
        testSummaries: testSummaries,
        testCode: testCode,
        includeComments: includeComments
      };
      
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `test-cases-${timestamp}.json`;
      a.click();
    } else {
      const blob = new Blob([testCode], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `test-cases-${timestamp}.${exportFormat}`;
      a.click();
    }
  };

  return (
    <div className="export-options">
      <h3>Export Options</h3>
      
      <div className="export-section">
        <label>Format:</label>
        <select 
          value={exportFormat} 
          onChange={(e) => setExportFormat(e.target.value)}
        >
          <option value="javascript">JavaScript</option>
          <option value="typescript">TypeScript</option>
          <option value="python">Python</option>
          <option value="json">JSON</option>
        </select>
      </div>
      
      <div className="export-section">
        <label>
          <input 
            type="checkbox" 
            checked={includeComments}
            onChange={(e) => setIncludeComments(e.target.checked)}
          />
          Include comments
        </label>
      </div>
      
      <button 
        className="generator-button"
        onClick={handleExport}
        disabled={!testCode}
      >
        Export Test Cases
      </button>
    </div>
  );
};

export default ExportOptions;
