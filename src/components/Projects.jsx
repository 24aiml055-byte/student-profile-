import React, { useState, useEffect, useCallback } from 'react';
import Spinner from './Spinner';
import ErrorMessage from './ErrorMessage';
import RepoCard from './RepoCard';
import './Projects.css';

const fallbackProjects = [
  {
    id: 1,
    name: 'student-profile-',
    description: '🎓 Personal student portfolio built with React, featuring routing, state management, and API integration.',
    html_url: 'https://github.com/24aiml055-byte/student-profile-',
    stargazers_count: 5,
    language: 'JavaScript',
    forks_count: 1,
    updated_at: new Date().toISOString()
  },
  {
    id: 2,
    name: 'Paper-Trail',
    description: '📜 Academic paper search and literature research platform designed to streamline scientific paper lookup.',
    html_url: 'https://github.com/24aiml055-byte',
    stargazers_count: 3,
    language: 'React 19',
    forks_count: 0,
    updated_at: new Date().toISOString()
  },
  {
    id: 3,
    name: 'AIML-Repository',
    description: '🤖 Collection of Artificial Intelligence and Machine Learning practical projects and algorithm implementations.',
    html_url: 'https://github.com/24aiml055-byte',
    stargazers_count: 4,
    language: 'Python',
    forks_count: 2,
    updated_at: new Date().toISOString()
  }
];

function Projects({ username = '24aiml055-byte', projectsList }) {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isRateLimited, setIsRateLimited] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchRepositories = useCallback(async () => {
    setLoading(true);
    setError(null);
    setIsRateLimited(false);

    try {
      const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`, {
        headers: {
          'Accept': 'application/vnd.github.v3+json'
        }
      });

      if (response.status === 403) {
        setIsRateLimited(true);
        setRepos(fallbackProjects);
        return;
      }

      if (!response.ok) {
        throw new Error(`Failed to fetch repositories (Status: ${response.status})`);
      }

      const data = await response.json();
      if (!Array.isArray(data)) {
        throw new Error('Unexpected data format received from GitHub API.');
      }

      if (data.length === 0) {
        setRepos(fallbackProjects);
      } else {
        setRepos(data);
      }
    } catch (err) {
      console.warn('GitHub API fetch error:', err.message);
      setError(err.message || 'Failed to fetch repositories.');
      // Use fallback projects so user interface never remains broken
      setRepos(fallbackProjects);
    } finally {
      setLoading(false);
    }
  }, [username]);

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

      {/* GitHub Rate Limit Warning Banner */}
      {isRateLimited && (
        <div className="rate-limit-notice">
          <span>⚡ GitHub API rate limit reached (60 requests/hr). Displaying featured student projects below:</span>
          <button onClick={fetchRepositories} className="btn-retry-api" title="Retry GitHub API">
            🔄 Retry API
          </button>
        </div>
      )}

      {/* Real-time Search Input */}
      {!loading && (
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

      {/* Conditional Loading State */}
      {loading && <Spinner message="Fetching repositories from GitHub..." />}

      {/* Error Message with Retry */}
      {!loading && error && !isRateLimited && repos.length === 0 && (
        <ErrorMessage message={error} onRetry={fetchRepositories} />
      )}

      {/* Repositories Grid */}
      {!loading && (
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
