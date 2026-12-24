import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Code2,
  Cpu,
  Database,
  Download,
  ExternalLink,
  Github,
  Info,
  MapPin,
  Moon,
  Star,
  Sun,
} from 'lucide-react';
import { JOURNEY_STOPS, PROFILE } from './data/journeyData';
import Architectural3DWorld from './components/Architectural3DWorld';
import FloatingNav from './components/FloatingNav';
import ProjectDemoModal from './components/ProjectDemoModal';
import ContactSection from './components/ContactSection';
import SnowfallOverlay from './components/SnowfallOverlay';
import { downloadResumeFile } from './utils/resumeDownload';

const SECTION_IDS = [
  'home',
  'about',
  'school',
  'college',
  'skills',
  'projects',
  'achievements',
  'horizon',
  'contact',
];

function getSkillIcon(name) {
  if (name === 'SQL') return Database;
  if (name.includes('Intelligence') || name.includes('Learning')) return Cpu;
  return Code2;
}

function getLocalClockInfo() {
  const now = new Date();
  const hour = now.getHours();
  const isNight = hour < 6 || hour >= 18;
  try {
    const label = new Intl.DateTimeFormat('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: 'Asia/Kolkata',
    }).format(now);
    return { label, isNight };
  } catch {
    return { label: 'IST', isNight };
  }
}

export default function App() {
  const depthRef = useRef(null);
  const zoneLabelRef = useRef(null);

  const [activeSection, setActiveSection] = useState('home');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [skillFilter, setSkillFilter] = useState('All');
  const [activeProjectDemo, setActiveProjectDemo] = useState(null);
  const [clockInfo, setClockInfo] = useState(getLocalClockInfo);
  const [themeOverride, setThemeOverride] = useState(null);

  const isNight = themeOverride ? themeOverride === 'night' : clockInfo.isNight;

  const stopsById = useMemo(
    () => Object.fromEntries(JOURNEY_STOPS.map((stop) => [stop.id, stop])),
    []
  );

  const homeStop = stopsById.home;
  const schoolStop = stopsById.school;
  const collegeStop = stopsById.college;
  const skillsStop = stopsById.skills;
  const projectsStop = stopsById.projects;
  const achievementsStop = stopsById.achievements;
  const destinationStop = stopsById.destination;

  useEffect(() => {
    document.documentElement.dataset.theme = isNight ? 'night' : 'day';
  }, [isNight]);

  useEffect(() => {
    const timer = setInterval(() => setClockInfo(getLocalClockInfo()), 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const shouldShowTop = y > 420;
        setShowBackToTop((prev) => (prev === shouldShowTop ? prev : shouldShowTop));

        const anchorY = window.innerHeight * 0.38;
        let current = 'home';
        for (const id of SECTION_IDS) {
          const el = document.getElementById(id);
          if (!el) continue;
          if (el.getBoundingClientRect().top <= anchorY) {
            current = id;
          }
        }
        setActiveSection((prev) => (prev === current ? prev : current));
        ticking = false;
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = useCallback((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const offsetTop = el.getBoundingClientRect().top + window.scrollY - 68;
    window.scrollTo({ top: Math.max(0, offsetTop), behavior: 'smooth' });
  }, []);

  const visibleSkills =
    skillFilter === 'All'
      ? skillsStop.details.skills
      : skillsStop.details.skills.filter((s) => s.category === skillFilter);

  return (
    <div className="arch-page-shell" data-theme={isNight ? 'night' : 'day'}>
      {/* Fixed Full-Viewport 3D Architectural Plaza & Corridor */}
      <Architectural3DWorld
        depthRef={depthRef}
        zoneLabelRef={zoneLabelRef}
        isNight={isNight}
      />
      <SnowfallOverlay />

      <FloatingNav
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onDownloadResume={downloadResumeFile}
      />

      {/* Right-Edge Vertical 3D Depth Rail */}
      <aside className="depth-rail" aria-hidden="true">
        <span className="depth-rail-dot" />
        <span ref={zoneLabelRef} className="depth-rail-zone">
          Plaza
        </span>
        <span ref={depthRef} className="depth-rail-meters">
          000 / 360 m
        </span>
      </aside>

      <main className="arch-scroll-content">
        {/* 01 HOME — Monumental 3D Plaza */}
        <section id="home" className="arch-plaza-section">
          <div className="plaza-top-row">
            <div className="plaza-headline-block">
              <h1 className="plaza-headline">
                <span className="plaza-headline-static">{PROFILE.name} —</span>
                <span className="hero-front-to-back hero-ftb-1" style={{ display: 'block' }}>
                  turning curiosity into<br />
                  practical technology.
                </span>
              </h1>
              <p className="plaza-subtext hero-front-to-back hero-ftb-2">{PROFILE.tagline}</p>
            </div>

            <div className="plaza-badge-block hero-front-to-back hero-ftb-2">
              <Star size={16} className="plaza-star-icon" />
              <div className="plaza-badge-title">Nandha Engineering College</div>
              <div className="plaza-badge-sub">B.Tech AI &amp; Data Science</div>
              <div className="plaza-badge-meta">
                Class of 2028<br />
                In progress
              </div>
            </div>
          </div>

          <div className="plaza-spacer" aria-hidden="true" />

          <div className="plaza-bottom-row">
            <ul className="plaza-focus-list hero-front-to-back hero-ftb-3">
              <li>Python &amp; Java</li>
              <li>Machine Learning &amp; Deep Learning</li>
              <li>Antigravity &amp; Prompting</li>
              <li>English &amp; Tamil (Fluent)</li>
            </ul>

            <div className="plaza-meta-strip hero-front-to-back hero-ftb-4">
              <div>
                <span className="meta-label">Degree</span>
                <span className="meta-value">B.Tech AI &amp; Data Science</span>
              </div>
              <div>
                <span className="meta-label">Based in</span>
                <span className="meta-value">Erode, Tamil Nadu 625531</span>
              </div>
              <div>
                <span className="meta-label">Local time</span>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <span className="meta-value">{clockInfo.label} IST</span>
                  <button
                    type="button"
                    className="theme-time-pill"
                    onClick={() => setThemeOverride(isNight ? 'day' : 'night')}
                    title="Auto-switches by time of day (6 AM – 6 PM Day, 6 PM – 6 AM Night). Click to preview."
                  >
                    {isNight ? <Moon size={12} /> : <Sun size={12} />}
                    <span>{isNight ? 'Night' : 'Day'}</span>
                  </button>
                </div>
              </div>
              <div>
                <button type="button" className="plaza-resume-link" onClick={downloadResumeFile}>
                  <Download size={14} />
                  <span>Resume</span>
                </button>
              </div>
            </div>

            <button
              type="button"
              className="plaza-scroll-cue hero-front-to-back hero-ftb-5"
              onClick={() => scrollToSection('about')}
            >
              <span>SCROLL</span>
              <ArrowDown size={14} />
            </button>
          </div>
        </section>

        {/* 02 ABOUT — Home & Personal Background (Short & Sweet) */}
        <section id="about" className="arch-corridor-section">
          <div className="container arch-about-grid">
            <div className="arch-portrait-column">
              <div className="arch-portrait-card">
                <img src={PROFILE.avatarImage} alt="Portrait of DHANYA SHRI.A.C" />
                <div className="arch-portrait-caption">
                  <MapPin size={14} />
                  <span>Erode, Tamil Nadu</span>
                </div>
              </div>
            </div>

            <div className="editorial-block">
              <div className="arch-kicker">02 • Home &amp; Background</div>
              <h2 className="editorial-title">
                Rooted in Erode —<br />
                <span className="editorial-title-muted">where curiosity began.</span>
              </h2>

              <p className="editorial-body">
                {homeStop.summary} Third-year Artificial Intelligence &amp; Data Science undergraduate
                building AI-driven and product-focused solutions from research through to working
                prototypes.
              </p>

              <div className="editorial-rule" />

              <div className="editorial-stats-row editorial-stats-row--3">
                <div className="editorial-stat">
                  <div className="editorial-stat-num">3rd Year</div>
                  <div className="editorial-stat-label">B.Tech AI &amp; Data Science</div>
                </div>
                <div className="editorial-stat">
                  <div className="editorial-stat-num">Erode</div>
                  <div className="editorial-stat-label">Tamil Nadu 625531</div>
                </div>
                <div className="editorial-stat">
                  <div className="editorial-stat-num">English &amp; Tamil</div>
                  <div className="editorial-stat-label">Fluent Languages</div>
                </div>
              </div>

              <div className="editorial-inline-meta">
                <div className="editorial-inline-label">Focus &amp; Interests</div>
                <div className="editorial-inline-text">
                  {homeStop.details.interests.join(', ')}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 03 SCHOOL JOURNEY — Mother's Matriculation Higher Secondary School */}
        <section id="school" className="arch-corridor-section">
          <div className="container">
            <div className="editorial-block editorial-block--wide">
              <div className="arch-kicker">03 • School Journey</div>
              <h2 className="editorial-title">
                {schoolStop.details.schoolName} —<br />
                <span className="editorial-title-muted">building the academic foundation.</span>
              </h2>

              <p className="editorial-body">{schoolStop.summary}</p>

              <div className="editorial-rule" />

              <div className="editorial-stats-row">
                <div className="editorial-stat">
                  <div className="editorial-stat-num">82.17%</div>
                  <div className="editorial-stat-label">Higher Secondary (12th)</div>
                </div>
                <div className="editorial-stat">
                  <div className="editorial-stat-num">2024</div>
                  <div className="editorial-stat-label">12th Completion Year</div>
                </div>
                <div className="editorial-stat">
                  <div className="editorial-stat-num">78.2%</div>
                  <div className="editorial-stat-label">SSLC (10th) Score</div>
                </div>
                <div className="editorial-stat">
                  <div className="editorial-stat-num">2022</div>
                  <div className="editorial-stat-label">10th Completion Year</div>
                </div>
              </div>

              <div className="editorial-inline-meta" style={{ marginBottom: 14 }}>
                <div className="editorial-inline-label">Campus &amp; Location</div>
                <div className="editorial-inline-text">
                  {schoolStop.details.schoolName}, {schoolStop.details.schoolLocation}
                </div>
              </div>

              <div className="subgrid-3">
                {schoolStop.details.memories.map((memory, idx) => (
                  <div key={memory} className="subtle-card">
                    <div className="subtle-label">Milestone 0{idx + 1}</div>
                    <p className="subtle-note">{memory}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 04 COLLEGE JOURNEY — Nandha Engineering College */}
        <section id="college" className="arch-corridor-section">
          <div className="container">
            <div className="editorial-block editorial-block--wide">
              <div className="arch-kicker">04 • College Journey</div>
              <h2 className="editorial-title">
                Nandha Engineering College —<br />
                <span className="editorial-title-muted">B.Tech, Artificial Intelligence &amp; Data Science.</span>
              </h2>

              <p className="editorial-body">{collegeStop.summary}</p>

              <div className="editorial-rule" />

              <div className="editorial-stats-row">
                <div className="editorial-stat">
                  <div className="editorial-stat-num">7.9 / 10.0</div>
                  <div className="editorial-stat-label">Current CGPA</div>
                </div>
                <div className="editorial-stat">
                  <div className="editorial-stat-num">2028</div>
                  <div className="editorial-stat-label">Expected Graduation</div>
                </div>
                <div className="editorial-stat">
                  <div className="editorial-stat-num">In progress</div>
                  <div className="editorial-stat-label">Program Status</div>
                </div>
                <div className="editorial-stat">
                  <div className="editorial-stat-num">Erode</div>
                  <div className="editorial-stat-label">Tamil Nadu, India</div>
                </div>
              </div>

              <div className="editorial-inline-label" style={{ marginBottom: 12 }}>
                Technical Learning Journey
              </div>
              <div className="subgrid-2">
                {collegeStop.details.learningJourney.map((step) => (
                  <div key={step.phase} className="subtle-card">
                    <div className="subtle-title">{step.phase}</div>
                    <p className="subtle-note">{step.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 05 SKILLS JOURNEY — Technical Toolkit */}
        <section id="skills" className="arch-corridor-section">
          <div className="container">
            <div className="editorial-block editorial-block--wide">
              <div className="arch-kicker">05 • Skills Journey</div>
              <h2 className="editorial-title">
                Core Technical Stack —<br />
                <span className="editorial-title-muted">languages, analytics &amp; AI.</span>
              </h2>
              <p className="editorial-body">{skillsStop.summary}</p>

              <div className="editorial-rule" />

              <div className="skills-filter-row" role="tablist" aria-label="Filter skills by category">
                {skillsStop.details.categories.map((cat) => (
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
                          <SkillIcon size={17} />
                        </div>
                        <span className="skill-level-tag">{skill.level}</span>
                      </div>
                      <div className="subtle-title">{skill.name}</div>
                      <p className="subtle-note" style={{ marginBottom: 8 }}>
                        {skill.description}
                      </p>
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
          </div>
        </section>

        {/* 06 PROJECTS JOURNEY — Selected Work */}
        <section id="projects" className="arch-corridor-section">
          <div className="container">
            <div className="editorial-block editorial-block--wide">
              <div className="arch-kicker">06 • Projects Journey</div>
              <h2 className="editorial-title">
                Selected Work —<br />
                <span className="editorial-title-muted">systems, traceability &amp; product.</span>
              </h2>
              <p className="editorial-body">{projectsStop.summary}</p>

              <div className="editorial-rule" />

              <div className="projects-grid">
                {projectsStop.details.projects.map((project) => (
                  <article key={project.id} className="project-card">
                    <div className="project-thumb-wrap">
                      <img src={project.image} alt={`${project.title} preview`} />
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
                          onClick={() => setActiveProjectDemo(project)}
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
          </div>
        </section>

        {/* 07 ACHIEVEMENTS — Recognitions & Milestone Slots */}
        <section id="achievements" className="arch-corridor-section">
          <div className="container">
            <div className="editorial-block editorial-block--wide">
              <div className="arch-kicker">07 • Achievements</div>
              <h2 className="editorial-title">
                Achievements &amp; Milestones —<br />
                <span className="editorial-title-muted">verified builds &amp; upcoming credentials.</span>
              </h2>
              <p className="editorial-body">{achievementsStop.summary}</p>

              <div className="editorial-rule" />

              <div className="subgrid-3" style={{ marginBottom: 16 }}>
                {achievementsStop.details.verifiedHighlights.map((item) => (
                  <div key={item.title} className="subtle-card">
                    <div className="subtle-label">{item.badge}</div>
                    <div className="subtle-title">{item.title}</div>
                    <div className="subtle-note" style={{ fontWeight: 600, marginBottom: 4 }}>
                      {item.org}
                    </div>
                    <p className="subtle-note">{item.description}</p>
                  </div>
                ))}
              </div>

              {achievementsStop.details.integrityNote && (
                <div className="notice-banner">
                  <Info size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{achievementsStop.details.integrityNote}</span>
                </div>
              )}

              <div className="subgrid-3">
                {achievementsStop.details.milestoneSlots.map((slot) => (
                  <div
                    key={slot.category}
                    className={`subtle-card ${slot.isVerified ? '' : 'subtle-card--dashed'}`}
                  >
                    <div className="subtle-label">{slot.status}</div>
                    <div className="subtle-title">{slot.category}</div>
                    {slot.meta && (
                      <div className="subtle-note" style={{ fontWeight: 600, marginBottom: 4 }}>
                        {slot.meta}
                      </div>
                    )}
                    <p className="subtle-note">{slot.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 08 HORIZON — Career Ambitions & Future Plan */}
        <section id="horizon" className="arch-corridor-section">
          <div className="container">
            <div className="editorial-block editorial-block--wide">
              <div className="arch-kicker">08 • Career Horizon</div>
              <h2 className="editorial-title">
                The Horizon Ahead —<br />
                <span className="editorial-title-muted">AI, data &amp; human-centered engineering.</span>
              </h2>
              <p className="editorial-body">{destinationStop.summary}</p>

              <div className="editorial-rule" />

              <div className="subgrid-3" style={{ marginBottom: 18 }}>
                {destinationStop.details.pillars.map((pillar) => (
                  <div key={pillar.title} className="subtle-card">
                    <div className="subtle-label">{pillar.horizon}</div>
                    <div className="subtle-title">{pillar.title}</div>
                    <p className="subtle-note">{pillar.description}</p>
                  </div>
                ))}
              </div>

              <div className="editorial-inline-meta">
                <div className="editorial-inline-label">Summary Statement</div>
                <div className="editorial-inline-text">
                  {destinationStop.details.closingStatement}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 09 CONTACT */}
        <section id="contact" className="arch-corridor-section arch-contact-wrap">
          <ContactSection />
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            <strong>{PROFILE.name}</strong> — {PROFILE.location}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
            <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={PROFILE.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </div>
      </footer>

      <button
        type="button"
        className={`back-to-top-btn ${showBackToTop ? '' : 'is-hidden'}`}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <ArrowUp size={18} />
      </button>

      <ProjectDemoModal
        project={activeProjectDemo}
        onClose={() => setActiveProjectDemo(null)}
      />
    </div>
  );
}
