import React from 'react';

const FileSelector = ({ selectedFiles, setSelectedFiles }) => {
  const toggleFile = (index) => {
    const newFiles = [...selectedFiles];
    newFiles.splice(index, 1); // remove selected file by index
    setSelectedFiles(newFiles);
  };

  return (
    <div className="mt-6">
      <h3 className="text-xl font-semibold mb-2">Step 2: Review Selected Files</h3>
      {selectedFiles.length === 0 ? (
        <p>No files selected yet.</p>
      ) : (
        <ul className="border rounded p-4">
          {selectedFiles.map((file, index) => (
            <li key={index} className="mb-2">
              <button
                className="text-red-500 underline"
                onClick={() => toggleFile(index)}
              >
                Remove File {index + 1}
              </button>
              <pre className="text-sm bg-gray-100 p-2 mt-1 overflow-x-auto">{file.slice(0, 300)}...</pre>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default FileSelector;
