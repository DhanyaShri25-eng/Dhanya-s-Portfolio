import { useEffect, useRef, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: '01 HOME' },
  { id: 'about', label: '02 ABOUT' },
  { id: 'school', label: '03 SCHOOL' },
  { id: 'college', label: '04 COLLEGE' },
  { id: 'skills', label: '05 SKILLS' },
  { id: 'projects', label: '06 PROJECTS' },
  { id: 'achievements', label: '07 ACHIEVEMENTS' },
  { id: 'horizon', label: '08 HORIZON' },
  { id: 'contact', label: '09 CONTACT' },
];

export default function FloatingNav({ activeSection, onNavigate, onDownloadResume }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const progressFillRef = useRef(null);

  useEffect(() => {
    let ticking = false;

    const updateProgress = () => {
      ticking = false;
      if (!progressFillRef.current) return;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      progressFillRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <div className="scroll-progress-track" aria-hidden="true">
        <div ref={progressFillRef} className="scroll-progress-fill" style={{ transform: 'scaleX(0)' }} />
      </div>

      <header className="arch-nav-wrap">
        <div className="arch-nav-row">
          <button
            type="button"
            className="arch-brand-pill"
            onClick={() => handleNavClick('home')}
          >
            <span className="arch-brand-bars" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span>DHANYA SHRI.A.C</span>
          </button>

          <nav className="arch-center-nav" aria-label="Portfolio Navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`arch-nav-pill ${activeSection === item.id ? 'is-active' : ''}`}
                onClick={() => handleNavClick(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="arch-right-pills">
            <button type="button" className="arch-action-pill" onClick={onDownloadResume}>
              <Download size={14} />
              <span>Resume</span>
            </button>
            <button
              type="button"
              className="arch-status-pill"
              onClick={() => handleNavClick('contact')}
            >
              <span className="status-dot-subtle" aria-hidden="true" />
              <span>Open to projects</span>
            </button>
          </div>

          <button
            type="button"
            className="nav-mobile-toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile Navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`arch-nav-pill ${activeSection === item.id ? 'is-active' : ''}`}
              onClick={() => handleNavClick(item.id)}
            >
              {item.label}
            </button>
          ))}
          <button type="button" className="arch-nav-pill" onClick={onDownloadResume}>
            Download Resume
          </button>
        </div>
      )}
    </>
  );
}
