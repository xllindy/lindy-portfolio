import React, { useState } from 'react';
import ProjectDialog from './ProjectDialog';
import { image } from '../utils/image';
import { projects } from '../data/projects';

export default function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <section className="projects section" id="projects" aria-labelledby="projects-title">
      <h2 className="eyebrow" id="projects-title">
        Projects
      </h2>

      <div className="project-grid">
        {projects.map((project) => (
          <button
            key={project.id}
            className="project"
            style={{ '--accent': project.color }}
            onClick={() => setSelected(project)}
            aria-label={`View ${project.name} project`}
          >
            <img src={image(project.id)} alt={`${project.name} — ${project.category}`} loading="lazy" />
            <span className="project-hint">
              Explore {project.name} <span>↗</span>
            </span>
          </button>
        ))}
      </div>

      {selected && <ProjectDialog project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
