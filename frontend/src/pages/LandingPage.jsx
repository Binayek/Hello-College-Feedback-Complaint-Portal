import React from 'react';
import { Link } from 'react-router-dom';
import Logo from '../components/shared/Logo';

export default function Landing() {
  return (
    <div className="landing-page">
      <nav className="landing-nav">
        <Link to="/" className="landing-brand" aria-label="Hello College home">
          <Logo showTagline width={240} />
        </Link>
        <div className="landing-nav-actions">
          <Link to="/login" className="landing-sign-in">Sign in</Link>
          <Link to="/register" className="landing-nav-cta">Create account</Link>
        </div>
      </nav>

      <main>
        <section className="landing-hero">
          <div className="landing-hero-copy">
            <div className="landing-eyebrow">
              <span className="landing-eyebrow-dot" />
              Your campus. One accountable space.
            </div>
            <h1>Speak up.<br /><span>See things move.</span></h1>
            <p>
              Share feedback, start campus discussions, or raise a concern—
              privately and with a clear path to resolution.
            </p>
            <div className="landing-actions">
              <Link to="/register" className="landing-primary-btn">
                Get started
                <span aria-hidden="true">→</span>
              </Link>
              <Link to="/login" className="landing-secondary-btn">Sign in</Link>
            </div>
            <div className="landing-trust">
              <span>✓ Privacy-first</span>
              <span>✓ Tracked complaints</span>
              <span>✓ Campus moderated</span>
            </div>
          </div>

          <div className="landing-preview" aria-label="Complaint status preview">
            <div className="preview-topbar">
              <div>
                <span className="preview-kicker">Your activity</span>
                <strong>Complaint overview</strong>
              </div>
              <span className="preview-avatar">S</span>
            </div>
            <div className="preview-body">
              <div className="preview-status-row">
                <div>
                  <span className="preview-status-label">Case HC-2048</span>
                  <h3>Library book availability</h3>
                </div>
                <span className="preview-status">In progress</span>
              </div>
              <div className="preview-progress">
                <div className="preview-progress-label">
                  <span>Resolution progress</span>
                  <strong>60%</strong>
                </div>
                <div className="preview-track"><span /></div>
              </div>
              <div className="preview-timeline">
                <div className="preview-step complete">
                  <span>✓</span>
                  <div><strong>Submitted</strong><small>Today, 10:24 AM</small></div>
                </div>
                <div className="preview-step complete">
                  <span>✓</span>
                  <div><strong>Assigned to faculty</strong><small>Today, 11:05 AM</small></div>
                </div>
                <div className="preview-step active">
                  <span>3</span>
                  <div><strong>Under review</strong><small>Updates will appear here</small></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="landing-channels">
          <div className="landing-section-heading">
            <span>How it works</span>
            <h2>Choose the right way to be heard</h2>
          </div>
          <div className="landing-channel-grid">
            {[
              {
                title: 'Community board',
                desc: 'Ask questions, exchange ideas, and join open discussions with your campus.',
                icon: 'community',
                tone: 'blue',
              },
              {
                title: 'Formal complaint',
                desc: 'Report an issue with clear ownership, status updates, and an audit trail.',
                icon: 'complaint',
                tone: 'amber',
              },
              {
                title: 'Anonymous option',
                desc: 'Share honestly with your identity protected, except in legal investigations.',
                icon: 'privacy',
                tone: 'green',
              },
            ].map((channel) => (
              <article className={`landing-channel landing-channel-${channel.tone}`} key={channel.title}>
                <div className="landing-channel-icon" aria-hidden="true">
                  {channel.icon === 'community' && (
                    <svg viewBox="0 0 24 24"><path d="M16 18v-1.5c0-1.9-1.8-3.5-4-3.5s-4 1.6-4 3.5V18M12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM18 10a2.5 2.5 0 0 1 0 5M21 18v-1.2c0-1.5-1.1-2.8-2.7-3.3" /></svg>
                  )}
                  {channel.icon === 'complaint' && (
                    <svg viewBox="0 0 24 24"><path d="M7 3h10v18H7zM10 7h4M10 11h4M10 15h2" /></svg>
                  )}
                  {channel.icon === 'privacy' && (
                    <svg viewBox="0 0 24 24"><path d="M12 3l7 3v5c0 5-3 8.2-7 10-4-1.8-7-5-7-10V6l7-3Z" /><path d="m9 12 2 2 4-4" /></svg>
                  )}
                </div>
                <h3>{channel.title}</h3>
                <p>{channel.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="landing-roles">
          <div className="landing-section-heading">
            <span>Built for campus</span>
            <h2>Everyone has a clear role</h2>
          </div>
          <div className="landing-role-grid">
            {[
              { role: 'Students', color: 'blue', title: 'Raise your voice', items: ['Create posts and complaints', 'Choose anonymity', 'Track every update'] },
              { role: 'Teachers', color: 'green', title: 'Take action', items: ['Review assigned cases', 'Respond to students', 'Resolve concerns'] },
              { role: 'Admins', color: 'amber', title: 'Keep campus moving', items: ['Assign responsibility', 'Moderate discussions', 'View campus insights'] },
            ].map((card) => (
              <article className="landing-role-card" key={card.role}>
                <div className={`landing-role-dot landing-role-${card.color}`} />
                <span className="landing-role-name">{card.role}</span>
                <h3>{card.title}</h3>
                <ul>
                  {card.items.map((item) => (
                    <li key={item}><span>✓</span>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="landing-footer">
        <div>
          <strong>Hello College</strong>
          <span>Student Feedback &amp; Complaint Portal</span>
        </div>
        <div className="landing-footer-links">
          <Link to="/register">Create account</Link>
          <Link to="/login">Sign in</Link>
        </div>
      </footer>
    </div>
  );
}
