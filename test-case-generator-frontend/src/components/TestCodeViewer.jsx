import React from 'react';

const TestCodeViewer = ({ code }) => {
  if (!code) return null; // ⛔️ Do not render anything if no code

  return (
    <div className="mt-6">
      <h3 className="text-xl font-semibold mb-2">Step 4: Generated Test Code</h3>
      <pre className="code-viewer">
        <code>{code}</code>
      </pre>
    </div>
  );
};

export default TestCodeViewer;
