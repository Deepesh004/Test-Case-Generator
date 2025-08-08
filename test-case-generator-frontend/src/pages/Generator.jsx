import React, { useState } from 'react';
import axios from 'axios';
import RepoList from '../components/RepoList';
import FileSelector from '../components/FileSelector';
import TestSummaryList from '../components/TestSummaryList';
import TestCodeViewer from '../components/TestCodeViewer';
import ProgressBar from '../components/ProgressBar';
import TestCasePreview from '../components/TestCasePreview';
import ExportOptions from '../components/ExportOptions';
import '../styles/Generator.css';

const Generator = () => {
  // ✅ Declare all state correctly
  const [selectedFiles, setSelectedFiles] = useState([]); // real files from GitHub
  const [summaries, setSummaries] = useState([]);
  const [selectedSummary, setSelectedSummary] = useState(null);
  const [testCode, setTestCode] = useState('');

  // ✅ Call backend to generate AI test case summaries
  const [isGeneratingSummaries, setIsGeneratingSummaries] = useState(false);
  
  const handleGenerateSummaries = async () => {
    if (selectedFiles.length === 0) {
      alert('Please select some files first!');
      return;
    }

    setIsGeneratingSummaries(true);
    try {
      const response = await axios.post('http://localhost:8000/generate-summaries', {
        files: selectedFiles
      });
      
      if (response.data.error) {
        alert('Error: ' + response.data.error);
      } else {
        setSummaries(response.data.summaries);
      }
    } catch (error) {
      console.error('Error generating summaries:', error);
      alert('Failed to generate summaries. Please check if the backend server is running on http://localhost:8000 and your API key is set');
    } finally {
      setIsGeneratingSummaries(false);
    }
  };

  // ✅ Call backend to generate code for selected summary
  const handleGenerateCode = async () => {
    try {
      const response = await axios.post('http://localhost:8000/generate-code', {
        summary: selectedSummary
      });
      setTestCode(response.data.code);
    } catch (error) {
      console.error('Error generating code:', error);
    }
  };

  return (
    <div className="generator-container">
      <div className="generator-header">
        <h1 className="generator-title">Generate Test Cases</h1>
        <p className="generator-subtitle">Create comprehensive test cases for your GitHub repositories</p>
      </div>

      <div className="generator-card">
        <h2 className="card-header">Step 1: Select Repository</h2>
        <RepoList setSelectedFiles={setSelectedFiles} />
      </div>

      <div className="generator-card">
        <h2 className="card-header">Step 2: Choose Files</h2>
        <FileSelector selectedFiles={selectedFiles} setSelectedFiles={setSelectedFiles} />
      </div>

      <div className="generator-card">
        <h2 className="card-header">Step 3: Generate Summaries</h2>
        <button
          className="generator-button"
          onClick={handleGenerateSummaries}
          disabled={isGeneratingSummaries || selectedFiles.length === 0}
        >
          {isGeneratingSummaries ? (
            <>
              <span className="loading-spinner"></span>
              Generating...
            </>
          ) : (
            'Generate Test Summaries'
          )}
        </button>
      </div>

      {summaries.length > 0 && (
        <div className="generator-card">
          <h2 className="card-header">Step 4: Select Test Summary</h2>
          <TestSummaryList summaries={summaries} onSelect={setSelectedSummary} />
        </div>
      )}

      {selectedSummary && (
        <div className="generator-card">
          <h2 className="card-header">Step 5: Generate Test Code</h2>
          <button
            className="generator-button"
            onClick={handleGenerateCode}
          >
            Generate Test Code
          </button>
        </div>
      )}

      {testCode && (
        <div className="generator-card">
          <h2 className="card-header">Generated Test Code</h2>
          <TestCodeViewer code={testCode} />
        </div>
      )}
    </div>
  );
};

export default Generator;
