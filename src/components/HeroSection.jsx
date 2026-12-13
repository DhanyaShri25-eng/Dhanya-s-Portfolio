import { Compass, Download, MapPin, Sparkles, ArrowDown } from 'lucide-react';
import { PROFILE } from '../data/journeyData';

export default function HeroSection({ onExploreJourney, onDownloadResume }) {
  return (
    <section id="hero" className="hero-section">
      <div className="container">
        <div className="hero-card">
          <div>
            <div className="hero-badge">
              <Sparkles size={15} />
              <span>Interactive Journey Portfolio • {PROFILE.name}</span>
            </div>

            <h1 className="hero-title">
              <span className="hero-title-gradient">{PROFILE.headline}</span>
            </h1>

            <p className="hero-subtitle">{PROFILE.subtitle}</p>

            <p className="hero-intro">{PROFILE.tagline}</p>

            <div className="hero-actions">
              <button type="button" className="btn btn-primary" onClick={onExploreJourney}>
                <Compass size={18} />
                <span>Explore My Journey</span>
                <ArrowDown size={16} />
              </button>

              <button type="button" className="btn btn-secondary" onClick={onDownloadResume}>
                <Download size={18} />
                <span>Download Resume</span>
              </button>
            </div>

            <div className="hero-quick-stats">
              <div className="stat-chip">
                <MapPin size={15} color="#38bdf8" />
                <span>{PROFILE.location}</span>
              </div>
              <div className="stat-chip">
                <span>7 Roadmap Stops</span>
              </div>
              <div className="stat-chip">
                <span>AI • ML • Data • Product</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="avatar-3d-frame">
              <img
                src={PROFILE.avatarImage}
                alt="Portrait of Dhanya Shri"
              />
              <div className="avatar-floating-tag avatar-floating-tag--top">
                <Sparkles size={14} />
                <span>B.Tech AI &amp; Data Science</span>
              </div>
              <div className="avatar-floating-tag avatar-floating-tag--bottom">
                <MapPin size={14} />
                <span>Erode, Tamil Nadu</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
