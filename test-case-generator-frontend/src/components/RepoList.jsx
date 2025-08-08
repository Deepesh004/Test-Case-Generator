import React, { useState } from 'react';

const RepoList = ({ setSelectedFiles }) => {
  const [repos, setRepos] = useState([]);
  const [token, setToken] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedRepo, setSelectedRepo] = useState(null);
  const [loadingRepo, setLoadingRepo] = useState(null);

  const fetchRepos = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('https://api.github.com/user/repos', {
        headers: {
          Authorization: `token ${token}`,
        },
      });

      if (!response.ok) throw new Error('Invalid token or unauthorized');

      const data = await response.json();
      setRepos(data);
    } catch (err) {
      setError(err.message);
      setRepos([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchRepoFiles = async (repoFullName) => {
    setError('');
    setLoadingRepo(repoFullName);
    try {
      const response = await fetch(`https://api.github.com/repos/${repoFullName}/contents`, {
        headers: {
          Authorization: `token ${token}`,
        },
      });

      if (!response.ok) throw new Error('Cannot fetch repo files');

      const contents = await response.json();
      
      // Get all files (not just code files)
      const allFiles = contents.filter(file => file.type === 'file');
      
      const filesContent = [];

      for (const file of allFiles) {
        try {
          const fileRes = await fetch(file.download_url);
          const text = await fileRes.text();
          filesContent.push(`# ${file.name}\n${text}`);
        } catch (fileError) {
          console.warn(`Could not fetch file: ${file.name}`, fileError);
        }
      }

      setSelectedFiles(filesContent);
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoadingRepo(null);
    }
  };

  return (
    <div className="mb-8">
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-xl font-semibold mb-4 text-gray-900">GitHub Repository Access</h3>
        
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="password"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter GitHub Personal Access Token"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && fetchRepos()}
          />
          <button
            onClick={fetchRepos}
            disabled={loading || !token.trim()}
            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200 font-medium"
          >
            {loading ? 'Loading...' : 'Load Repositories'}
          </button>
        </div>
        
        <p className="text-sm text-gray-600 mt-2">
          Your token is used only to fetch your repositories and will not be stored.
        </p>
      </div>

      {error && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-md">
          <p className="text-red-700 font-medium">Error: {error}</p>
        </div>
      )}

      {loading && (
        <div className="mt-6 flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span className="ml-3 text-gray-600">Loading your repositories...</span>
        </div>
      )}

      {repos.length > 0 && (
        <div className="mt-6">
          <h4 className="text-lg font-semibold mb-4 text-gray-900">Select a Repository:</h4>
          <div className="grid gap-4 max-h-96 overflow-y-auto pr-2">
            {repos.map((repo) => (
              <button
                key={repo.id}
                className={`w-full text-left p-4 bg-white border rounded-lg shadow-sm transition-all duration-200 ${
                  loadingRepo === repo.full_name
                    ? 'border-blue-500 bg-blue-50 opacity-75'
                    : 'border-gray-200 hover:border-blue-300 hover:shadow-md hover:bg-blue-50'
                } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                onClick={() => fetchRepoFiles(repo.full_name)}
                disabled={loadingRepo !== null}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="font-semibold text-gray-900 text-lg">{repo.name}</div>
                    <div className="text-sm text-gray-600 font-mono">{repo.full_name}</div>
                    {repo.description && (
                      <div className="text-sm text-gray-700 mt-2 line-clamp-2">
                        {repo.description}
                      </div>
                    )}
                    <div className="flex items-center gap-4 mt-3 text-xs">
                      <span className="bg-gray-100 px-2 py-1 rounded">⭐ {repo.stargazers_count || 0}</span>
                      <span className="bg-gray-100 px-2 py-1 rounded">🍴 {repo.forks_count || 0}</span>
                      <span className="text-gray-500">Updated: {new Date(repo.updated_at).toLocaleDateString()}</span>
                    </div>
                  </div>
                  {loadingRepo === repo.full_name && (
                    <div className="ml-3 flex items-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default RepoList;
