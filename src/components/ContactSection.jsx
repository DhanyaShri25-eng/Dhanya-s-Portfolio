import { useState } from 'react';
import { CheckCircle2, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/journeyData';

export default function ContactSection() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      return;
    }
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${formState.name || 'Visitor'}`
  )}&body=${encodeURIComponent(formState.message || 'Hi Dhanya, I visited your journey portfolio!')}`;

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="contact-shell">
          <div>
            <span className="section-kicker">Final Stop • Let&apos;s Connect</span>
            <h2 style={{ fontSize: 'clamp(1.7rem, 3vw, 2.3rem)', marginBottom: 10 }}>
              Ready to Start a New Chapter Together?
            </h2>
            <p style={{ color: 'var(--ink-secondary)' }}>
              Whether it&apos;s an internship, collaborative AI/software project, or product conversation, I&apos;d love to hear from you.
            </p>

            <div className="contact-links-list">
              <a href={`mailto:${PROFILE.email}`} className="contact-item-card">
                <div className="contact-icon-circle">
                  <Mail size={19} />
                </div>
                <div>
                  <div className="soft-box-label">Email</div>
                  <div style={{ fontWeight: 700, color: 'var(--ink-primary)' }}>{PROFILE.email}</div>
                </div>
              </a>

              <a href={`tel:${PROFILE.phone}`} className="contact-item-card">
                <div className="contact-icon-circle">
                  <Phone size={19} />
                </div>
                <div>
                  <div className="soft-box-label">Phone</div>
                  <div style={{ fontWeight: 700, color: 'var(--ink-primary)' }}>{PROFILE.phone}</div>
                </div>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="contact-item-card"
              >
                <div className="contact-icon-circle">
                  <Linkedin size={19} />
                </div>
                <div>
                  <div className="soft-box-label">LinkedIn</div>
                  <div style={{ fontWeight: 700, color: 'var(--ink-primary)', wordBreak: 'break-all' }}>
                    {PROFILE.linkedinDisplay}
                  </div>
                </div>
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="contact-item-card"
              >
                <div className="contact-icon-circle">
                  <Github size={19} />
                </div>
                <div>
                  <div className="soft-box-label">GitHub</div>
                  <div style={{ fontWeight: 700, color: 'var(--ink-primary)', wordBreak: 'break-all' }}>
                    {PROFILE.githubDisplay}
                  </div>
                </div>
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h3 style={{ fontSize: '1.3rem', marginBottom: 2 }}>Send a Message</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--ink-muted)', marginBottom: 4 }}>
              Direct inquiries go to {PROFILE.email} or call {PROFILE.phone}.
            </p>

            <div className="form-field">
              <label htmlFor="contact-name">Your Name</label>
              <input
                id="contact-name"
                type="text"
                required
                placeholder="Enter your name"
                value={formState.name}
                onChange={(e) => {
                  setSubmitted(false);
                  setFormState((s) => ({ ...s, name: e.target.value }));
                }}
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-email">Your Email</label>
              <input
                id="contact-email"
                type="email"
                required
                placeholder="you@example.com"
                value={formState.email}
                onChange={(e) => {
                  setSubmitted(false);
                  setFormState((s) => ({ ...s, email: e.target.value }));
                }}
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                rows={4}
                required
                placeholder="Share an opportunity, project idea, or greeting..."
                value={formState.message}
                onChange={(e) => {
                  setSubmitted(false);
                  setFormState((s) => ({ ...s, message: e.target.value }));
                }}
              />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                <Send size={16} />
                <span>Send Message</span>
              </button>
              <a href={mailtoHref} className="btn btn-secondary">
                <Mail size={16} />
                <span>Open Mail App</span>
              </a>
            </div>

            {submitted && (
              <div className="form-feedback" role="status">
                <CheckCircle2 size={18} />
                <span>
                  Thank you, {formState.name}! Your message is prepared. Click &ldquo;Open Mail App&rdquo; to send directly to {PROFILE.email}.
                </span>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
