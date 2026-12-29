// Projects section: numbered project list (left 40%) and active detail card (right 60%).
// Hover, click or keyboard focus switches the desktop card with a smooth fade and slide.
// On mobile, tapping a project name toggles its card directly underneath it.
import { useState } from 'react';
import { projectsContent } from '../content.js';
import './Projects.css';

// Formats array index into editorial two-digit numbering (01, 02, ...).
function formatNumber(index) {
  return String(index + 1).padStart(2, '0');
}

// Reusable card component shared by desktop preview and mobile accordion.
// Hides any empty field or button automatically.
function ProjectCard({ project, number }) {
  const hasTags = Array.isArray(project.tags) && project.tags.length > 0;
  const hasResults = Array.isArray(project.results) && project.results.length > 0;
  const hasImage = Boolean(project.image && project.image.trim());
  const hasGithub = Boolean(project.github && project.github.trim());
  const hasDemo = Boolean(project.demo && project.demo.trim());

  return (
    <article className="project-card">
      <div className="project-card-body">
        <span className="project-card-number">{number}</span>
        <h3 className="project-card-title">{project.title}</h3>

        {project.description && (
          <p className="project-card-description">{project.description}</p>
        )}

        {hasImage && (
          <div className="project-card-image-wrap">
            <img
              src={project.image}
              alt={`${project.title} preview`}
              className="project-card-image"
            />
          </div>
        )}

        {hasResults && (
          <div className="project-card-results">
            <span className="project-results-label">{projectsContent.resultsLabel}</span>
            <ul className="project-results-list">
              {project.results.map((result) => (
                <li key={result} className="project-result-item">
                  {result}
                </li>
              ))}
            </ul>
          </div>
        )}

        {hasTags && (
          <ul className="project-tags">
            {project.tags.map((tag) => (
              <li key={tag} className="project-tag">
                {tag}
              </li>
            ))}
          </ul>
        )}

        {(hasGithub || hasDemo) && (
          <div className="project-card-actions">
            {hasGithub && (
              <a
                href={project.github}
                className="button-pill button-outline"
                target="_blank"
                rel="noreferrer"
              >
                {projectsContent.githubButtonLabel}
              </a>
            )}
            {hasDemo && (
              <a
                href={project.demo}
                className="button-pill button-solid"
                target="_blank"
                rel="noreferrer"
              >
                {projectsContent.demoButtonLabel}
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

function Projects() {
  const items = projectsContent.items || [];
  // First project is selected by default on desktop.
  const [activeIndex, setActiveIndex] = useState(0);
  // Tracks which accordion card is open on mobile (null closes all).
  const [mobileOpenIndex, setMobileOpenIndex] = useState(0);

  if (items.length === 0) {
    return (
      <section id={projectsContent.id} className="projects-section">
        <div className="container">
          <h2 className="projects-heading">{projectsContent.title}</h2>
        </div>
      </section>
    );
  }

  const safeActiveIndex = activeIndex < items.length ? activeIndex : 0;
  const activeProject = items[safeActiveIndex];

  function handleSelect(index) {
    setActiveIndex(index);
  }

  function handleClick(index) {
    setActiveIndex(index);
    setMobileOpenIndex((current) => (current === index ? null : index));
  }

  return (
    <section id={projectsContent.id} className="projects-section">
      <div className="container">
        <header className="projects-header">
          <h2 className="projects-heading">{projectsContent.title}</h2>
        </header>

        <div className="projects-layout">
          {/* Left column (40%): numbered interactive list */}
          <ul className="projects-list">
            {items.map((project, index) => {
              const isActive = index === safeActiveIndex;
              const isMobileOpen = index === mobileOpenIndex;
              const number = formatNumber(index);

              return (
                <li key={`${project.title}-${index}`} className="projects-list-item">
                  <button
                    type="button"
                    className={`project-item-button ${isActive ? 'is-active' : ''}`}
                    aria-expanded={isMobileOpen}
                    onMouseEnter={() => handleSelect(index)}
                    onFocus={() => handleSelect(index)}
                    onClick={() => handleClick(index)}
                  >
                    <span className="project-item-number">{number}</span>
                    <span className="project-item-name">{project.title}</span>
                    <span className="project-item-arrow" aria-hidden="true">
                      →
                    </span>
                  </button>

                  {/* Mobile inline card shown directly beneath the tapped project */}
                  {isMobileOpen && (
                    <div className="project-mobile-panel">
                      <ProjectCard project={project} number={number} />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Right column (60%): single preview card for desktop */}
          <div className="projects-preview">
            <div key={`${activeProject.title}-${safeActiveIndex}`} className="project-preview-inner">
              <ProjectCard project={activeProject} number={formatNumber(safeActiveIndex)} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
