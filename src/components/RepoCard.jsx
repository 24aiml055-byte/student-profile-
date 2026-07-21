import React from 'react';

function RepoCard({ repo }) {
  if (!repo) return null;

  const {
    name,
    description,
    html_url,
    stargazers_count,
    language,
    forks_count,
    updated_at
  } = repo;

  // Format updated date
  const formattedDate = updated_at
    ? new Date(updated_at).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      })
    : null;

  return (
    <div className="project-card repo-card">
      <div className="repo-top-bar"></div>
      <div className="repo-header">
        <h3 className="project-title repo-name" title={name}>
          <span className="repo-icon">📁</span> {name}
        </h3>
        <span className="repo-stars" title="Star count">
          ⭐ {stargazers_count ?? 0}
        </span>
      </div>

      <p className="project-desc repo-desc">
        {description || 'No description available for this repository.'}
      </p>

      <div className="repo-meta">
        {language && (
          <span className="tech-tag repo-lang">
            <span className="lang-dot"></span>
            {language}
          </span>
        )}
        {forks_count > 0 && (
          <span className="repo-forks">🍴 {forks_count}</span>
        )}
        {formattedDate && (
          <span className="repo-date">📅 {formattedDate}</span>
        )}
      </div>

      <div className="repo-footer">
        <a
          href={html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="repo-link-btn"
        >
          <span>View Repository</span>
          <span className="arrow-icon">↗</span>
        </a>
      </div>
    </div>
  );
}

export default RepoCard;
