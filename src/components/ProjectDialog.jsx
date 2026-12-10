import React, { useEffect, useRef } from 'react';
import { image } from '../utils/image';

export default function ProjectDialog({ project, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <dialog
      ref={ref}
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      aria-labelledby="project-title"
    >
      <button className="close" onClick={onClose} aria-label="Close project">
        ×
      </button>
      <img src={image(project.id)} alt={`${project.name} project artwork`} />
      <div className="dialog-copy">
        <p className="eyebrow">{project.category}</p>
        <h2 id="project-title">{project.name}</h2>
        <p>A selected project from my portfolio.</p>
        <a href="mailto:lindyrutten@home.nl">Ask me about this project ↗</a>
      </div>
    </dialog>
  );
}
