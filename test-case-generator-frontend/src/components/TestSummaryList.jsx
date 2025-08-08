import React from 'react';

const TestSummaryList = ({ summaries = [], onSelect }) => {
  return (
    <div className="mt-6">
      <h3 className="text-xl font-semibold mb-2">Step 3: Select a Test Summary</h3>
      {summaries.length === 0 ? (
        <p>No summaries available yet.</p>
      ) : (
        <ul className="space-y-4">
          {summaries.map((summary, index) => (
            <li
              key={index}
              className={`p-4 border rounded cursor-pointer ${
                summary === onSelect ? 'bg-indigo-100 border-indigo-600' : 'bg-gray-100'
              }`}
              onClick={() => onSelect(summary)}
            >
              <p className="mb-2">{summary}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TestSummaryList;
