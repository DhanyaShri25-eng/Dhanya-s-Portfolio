import { useEffect } from 'react';
import { CheckCircle2, ExternalLink, Github, Layers, X } from 'lucide-react';

export default function ProjectDemoModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close project demonstration modal"
        >
          <X size={18} />
        </button>

        <div className="stop-tag-row" style={{ marginBottom: 10 }}>
          <span className="stop-pill stop-pill--blue">Interactive Project Preview</span>
          <span className="stop-location-pill">{project.year}</span>
        </div>

        <h2 id="project-modal-title" style={{ fontSize: '1.65rem', marginBottom: 4 }}>
          {project.title}
        </h2>
        <p style={{ color: '#475569', fontWeight: 600, marginBottom: 16 }}>
          {project.subtitle} • {project.role}
        </p>

        <div
          style={{
            borderRadius: 20,
            overflow: 'hidden',
            border: '1px solid rgba(148, 163, 184, 0.25)',
            marginBottom: 18,
          }}
        >
          <img
            src={project.image}
            alt={`${project.title} visual interface`}
            style={{ width: '100%', maxHeight: 330, objectFit: 'cover' }}
          />
        </div>

        <div className="subgrid-3" style={{ marginBottom: 18 }}>
          {project.demoMetrics.map((metric) => (
            <div key={metric.label} className="soft-box">
              <div className="soft-box-label">{metric.label}</div>
              <div className="soft-box-title" style={{ fontSize: '0.96rem' }}>
                {metric.value}
              </div>
            </div>
          ))}
        </div>

        <div className="soft-box" style={{ marginBottom: 16 }}>
          <div className="soft-box-label">Problem Statement</div>
          <p className="soft-box-text">{project.problemStatement}</p>
        </div>

        <div style={{ marginBottom: 16 }}>
          <div className="soft-box-label" style={{ marginBottom: 8 }}>
            Key Deliverables & Highlights
          </div>
          <ul className="bullet-list" style={{ marginTop: 0 }}>
            {project.highlights.map((hl) => (
              <li key={hl}>
                <CheckCircle2 size={16} color="#475569" style={{ flexShrink: 0, marginTop: 3 }} />
                <span>{hl}</span>
              </li>
            ))}
          </ul>
        </div>

        <div style={{ marginBottom: 20 }}>
          <div className="soft-box-label" style={{ marginBottom: 8 }}>
            Technologies & Stack
          </div>
          <div className="tag-row" style={{ marginTop: 0 }}>
            {project.technologies.map((tech) => (
              <span key={tech} className="mini-tag" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <Layers size={12} />
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
              style={{ padding: '10px 18px', fontSize: '0.9rem' }}
            >
              <ExternalLink size={16} />
              <span>Visit Live Site</span>
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className={`btn ${project.liveUrl ? 'btn-secondary' : 'btn-primary'}`}
            style={{ padding: '10px 18px', fontSize: '0.9rem' }}
          >
            <Github size={16} />
            <span>View GitHub Profile</span>
            <ExternalLink size={14} />
          </a>
          <button
            type="button"
            className="btn btn-secondary"
            style={{ padding: '10px 18px', fontSize: '0.9rem' }}
            onClick={onClose}
          >
            Back to Journey Road
          </button>
        </div>
      </div>
    </div>
  );
}
