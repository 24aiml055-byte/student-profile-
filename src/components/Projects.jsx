import React, { useState, useEffect, useCallback } from 'react';
import Spinner from './Spinner';
import ErrorMessage from './ErrorMessage';
import RepoCard from './RepoCard';
import './Projects.css';

function Projects({ username = '24aiml055-byte' }) {
  // State variables requirement
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Fetch API function using useCallback
  const fetchRepositories = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`);
  if (!response.ok) {
    throw new Error(`Failed to fetch repositories (Status: ${response.status})`);
  }
  const data = await response.json();
  if (!Array.isArray(data)) {
    throw new Error('Unexpected data format received from GitHub API.');
  }
  setRepos(data);
} catch (err) {
  setError(err.message || 'Failed to fetch repositories. Please check your connection.');
} finally {
  setLoading(false);
}
  }, [username]);

// useEffect requirement: fetch data once when component mounts
useEffect(() => {
  fetchRepositories();
}, [fetchRepositories]);

// Filter repositories by name in real time
const filteredRepos = repos.filter((repo) =>
  repo.name.toLowerCase().includes(searchTerm.toLowerCase().trim())
);

return (
  <section id="projects" className="projects-container">
    <h2>My Projects</h2>
    <p className="projects-subtitle">
      Explore repositories fetched dynamically from GitHub API
    </p>

    {/* Real-time Search Input */}
    {!loading && !error && (
      <div className="search-container">
        <input
          type="text"
          className="search-input"
          placeholder="🔍 Search repositories by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        {searchTerm && (
          <button
            className="clear-search-btn"
            onClick={() => setSearchTerm('')}
            aria-label="Clear search"
            type="button"
          >
            ✕
          </button>
        )}
      </div>
    )}

    {/* Conditional Rendering */}
    {loading && <Spinner message="Fetching repositories from GitHub..." />}

    {!loading && error && (
      <ErrorMessage message={error} onRetry={fetchRepositories} />
    )}

    {!loading && !error && (
      <>
        {filteredRepos.length > 0 ? (
          <div className="projects-grid">
            {filteredRepos.map((repo) => (
              <RepoCard key={repo.id} repo={repo} />
            ))}
          </div>
        ) : (
          <div className="no-results">
            <p>No repositories found matching "{searchTerm}".</p>
          </div>
        )}
      </>
    )}
  </section>
);
}

export default Projects;
