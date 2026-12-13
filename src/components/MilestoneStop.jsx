import { useEffect, useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  Briefcase,
  ChevronDown,
  ChevronUp,
  Code2,
  Cpu,
  Database,
  ExternalLink,
  FolderGit2,
  Github,
  GraduationCap,
  Home,
  Info,
  MapPin,
  Rocket,
  Sparkles,
} from 'lucide-react';

const STOP_ICONS = {
  home: Home,
  school: BookOpen,
  college: GraduationCap,
  skills: Code2,
  projects: FolderGit2,
  achievements: Award,
  destination: Rocket,
};

function getSkillIcon(name) {
  if (name === 'SQL') return Database;
  if (name.includes('Intelligence') || name.includes('Learning')) return Cpu;
  return Code2;
}

export default function MilestoneStop({
  stop,
  index,
  isExpanded,
  onToggle,
  registerPinRef,
  onOpenProjectDemo,
  forceVisible = false,
}) {
  const rowRef = useRef(null);
  const [isVisible, setIsVisible] = useState(forceVisible);
  const [skillFilter, setSkillFilter] = useState('All');

  useEffect(() => {
    if (forceVisible) {
      setIsVisible(true);
      return undefined;
    }
    const el = rowRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setSkillFilter('All');
  }, [stop.id]);

  const Icon = STOP_ICONS[stop.id] || MapPin;
  const isWide = stop.id === 'skills' || stop.id === 'projects';
  const alignmentClass = isWide ? 'is-wide' : index % 2 === 0 ? 'align-left' : 'align-right';

  const renderExpandedDetails = () => {
    if (stop.id === 'home') {
      return (
        <div className="milestone-body">
          <div className="home-interests-pills">
            {stop.details.interests.map((interest) => (
              <span key={interest} className="home-interest-chip">
                <Sparkles size={13} />
                <span>{interest}</span>
              </span>
            ))}
          </div>
        </div>
      );
    }

    if (stop.id === 'school') {
      return (
        <div className="milestone-body">
          <div className="subgrid-2">
            {stop.details.qualifications.map((q) => (
              <div key={q.level} className="soft-box">
                <div className="soft-box-label">
                  {q.year ? `${q.level} • ${q.year}` : q.level}
                </div>
                <div className="score-badge">
                  <span>{q.score}</span>
                  <span className="score-outof">/ {q.outOf}</span>
                </div>
                <div className="soft-box-title">{q.school}</div>
                <div className="soft-box-text">{q.location}</div>
              </div>
            ))}
          </div>

          <ul className="bullet-list">
            {stop.details.memories.map((memory) => (
              <li key={memory}>
                <span className="bullet-dot" aria-hidden="true" />
                <span>{memory}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    }

    if (stop.id === 'college') {
      return (
        <div className="milestone-body">
          {stop.details.placeholderNotice && (
            <div className="notice-banner">
              <Info size={16} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{stop.details.placeholderNotice}</span>
            </div>
          )}

          <div className="subgrid-2" style={{ marginBottom: 16 }}>
            {stop.details.academicFields.map((field) => (
              <div
                key={field.label}
                className={`soft-box ${field.isPlaceholder ? 'soft-box--placeholder' : ''}`}
              >
                <div className="soft-box-label">{field.label}</div>
                <div className="soft-box-text" style={{ fontWeight: 600 }}>
                  {field.value}
                </div>
              </div>
            ))}
          </div>

          <div className="soft-box-label" style={{ marginBottom: 10 }}>
            Technical Learning Journey
          </div>
          <div className="subgrid-2">
            {stop.details.learningJourney.map((step) => (
              <div key={step.phase} className="soft-box">
                <div className="soft-box-title">{step.phase}</div>
                <div className="soft-box-text">{step.detail}</div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (stop.id === 'skills') {
      const visibleSkills =
        skillFilter === 'All'
          ? stop.details.skills
          : stop.details.skills.filter((s) => s.category === skillFilter);

      return (
        <div className="milestone-body">
          <div className="skills-filter-row" role="tablist" aria-label="Filter skills by category">
            {stop.details.categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={skillFilter === cat}
                className={`filter-tab ${skillFilter === cat ? 'is-active' : ''}`}
                onClick={() => setSkillFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="subgrid-4">
            {visibleSkills.map((skill) => {
              const SkillIcon = getSkillIcon(skill.name);
              return (
                <div key={skill.name} className="skill-card">
                  <div className="skill-card-top">
                    <div className="skill-icon-box">
                      <SkillIcon size={18} />
                    </div>
                    <span className="skill-level-tag">{skill.level}</span>
                  </div>
                  <div className="soft-box-title">{skill.name}</div>
                  <div className="soft-box-text" style={{ fontSize: '0.84rem' }}>
                    {skill.description}
                  </div>
                  <div className="tag-row">
                    {skill.tags.map((tag) => (
                      <span key={tag} className="mini-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    if (stop.id === 'projects') {
      return (
        <div className="milestone-body">
          <div className="projects-grid">
            {stop.details.projects.map((project) => (
              <article key={project.id} className="project-card">
                <div className="project-thumb-wrap">
                  <img src={project.image} alt={`${project.title} preview mockup`} />
                  <span className="project-badge-overlay">{project.year}</span>
                </div>

                <div className="project-card-body">
                  <h3 className="project-title">{project.title}</h3>
                  <div className="project-subtitle">{project.subtitle}</div>

                  <div className="project-block-label">Problem Statement</div>
                  <p className="project-problem">{project.problemStatement}</p>

                  <div className="project-block-label">Description</div>
                  <p className="project-desc">{project.description}</p>

                  <div className="project-block-label">Technologies</div>
                  <div className="tag-row" style={{ marginTop: 4, marginBottom: 14 }}>
                    {project.technologies.map((tech) => (
                      <span key={tech} className="mini-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-actions">
                    <button
                      type="button"
                      className="btn-xs btn-xs-primary"
                      onClick={() => onOpenProjectDemo(project)}
                    >
                      <ExternalLink size={14} />
                      <span>Live Demo</span>
                    </button>
                    <a
                      className="btn-xs btn-xs-ghost"
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Github size={14} />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      );
    }

    if (stop.id === 'achievements') {
      return (
        <div className="milestone-body">
          <div className="subgrid-2" style={{ marginBottom: 16 }}>
            {stop.details.verifiedHighlights.map((item) => (
              <div key={item.title} className="soft-box">
                <div className="soft-box-label" style={{ color: '#f472b6' }}>
                  {item.badge}
                </div>
                <div className="soft-box-title">{item.title}</div>
                <div
                  className="soft-box-text"
                  style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: 6 }}
                >
                  {item.org}
                </div>
                <div className="soft-box-text">{item.description}</div>
              </div>
            ))}
          </div>

          <div className="notice-banner">
            <Info size={16} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>{stop.details.integrityNote}</span>
          </div>

          <div className="subgrid-2">
            {stop.details.milestoneSlots.map((slot) => (
              <div key={slot.category} className="soft-box soft-box--placeholder">
                <div className="soft-box-label">{slot.status}</div>
                <div className="soft-box-title">{slot.category}</div>
                <div className="soft-box-text">{slot.description}</div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (stop.id === 'destination') {
      return (
        <div className="milestone-body">
          <div className="subgrid-3" style={{ marginBottom: 16 }}>
            {stop.details.pillars.map((pillar) => (
              <div key={pillar.title} className="soft-box">
                <div className="soft-box-label" style={{ color: '#60a5fa' }}>
                  {pillar.horizon}
                </div>
                <div className="soft-box-title">{pillar.title}</div>
                <div className="soft-box-text">{pillar.description}</div>
              </div>
            ))}
          </div>

          <div
            className="soft-box"
            style={{
              background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.14), rgba(236, 72, 153, 0.14))',
              borderColor: 'rgba(236, 72, 153, 0.3)',
              display: 'flex',
              alignItems: 'flex-start',
              gap: 10,
            }}
          >
            <Sparkles size={18} color="#f472b6" style={{ flexShrink: 0, marginTop: 3 }} />
            <p className="soft-box-text" style={{ fontWeight: 500 }}>
              {stop.details.closingStatement}
            </p>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <section
      id={stop.id}
      ref={rowRef}
      className={`journey-stop-row ${alignmentClass} ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby={`${stop.id}-title`}
    >
      {/* Center Road Pin */}
      <div className="stop-pin-cell">
        <button
          type="button"
          ref={(el) => registerPinRef(stop.id, el)}
          className={`milestone-pin-btn milestone-pin-btn--${stop.accent} ${isExpanded ? 'is-open' : ''}`}
          onClick={() => onToggle(stop.id)}
          aria-expanded={isExpanded}
          aria-label={`${stop.stopNumber}: ${stop.shortLabel} — click to ${isExpanded ? 'collapse' : 'reveal'} information card`}
        >
          <Icon size={22} />
          <span className="pin-stop-num">{stop.stopNumber.replace('STOP ', '#')}</span>
        </button>
      </div>

      {/* Main Milestone Information Card */}
      <div className="stop-card-cell">
        <div className={`milestone-card ${isExpanded ? 'is-expanded' : ''}`}>
          <button
            type="button"
            className="milestone-header"
            onClick={() => onToggle(stop.id)}
            aria-expanded={isExpanded}
          >
            <div>
              <div className="stop-tag-row">
                <span className={`stop-pill stop-pill--${stop.accent}`}>{stop.stopNumber}</span>
                <span className="stop-location-pill">
                  <MapPin size={13} />
                  <span>{stop.location}</span>
                </span>
              </div>
              <h2 id={`${stop.id}-title`} className="milestone-title">
                {stop.title}
              </h2>
              <p className="milestone-subtitle">{stop.subtitle}</p>
            </div>

            <span className="expand-indicator">
              {isExpanded ? (
                <>
                  <span>Hide Card</span>
                  <ChevronUp size={15} />
                </>
              ) : (
                <>
                  <span>Reveal Info</span>
                  <ChevronDown size={15} />
                </>
              )}
            </span>
          </button>

          <p className="milestone-summary">{stop.summary}</p>

          {isExpanded && renderExpandedDetails()}
        </div>
      </div>

      {/* Side 3D Diorama Visual for Landmarks */}
      {stop.image && !isWide && (
        <div className="stop-diorama-cell">
          <div className="diorama-showcase">
            <img src={stop.image} alt={`${stop.shortLabel} 3D illustration`} />
            <div className="diorama-caption">
              <span>{stop.shortLabel}</span>
              <Briefcase size={13} />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
