'use client';

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-bg-glow"></div>
      <div className="hero-bg-grid"></div>

      <div className="hero-inner">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="hero-badge-dot"></span>
            Available for new projects
          </div>

          <h1 className="hero-title">
            Full-Stack Web Developer{' '}
            <span className="highlight">Crafting High-Performance Websites</span>
          </h1>

          <p className="hero-subtitle">
            I build fast, scalable and conversion-focused websites using WordPress, Shopify and
            modern web technologies.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn-primary" onClick={(e) => {
              e.preventDefault();
              document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
            }}>
              <span>View My Work</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
            <a href="#resume" className="btn-secondary" onClick={(e) => {
              e.preventDefault();
              document.querySelector('#resume')?.scrollIntoView({ behavior: 'smooth' });
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
              <span>Download CV</span>
            </a>
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <span className="hero-stat-value">3+</span>
              <span className="hero-stat-label">Years Exp.</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-value">50+</span>
              <span className="hero-stat-label">Projects</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-value">30+</span>
              <span className="hero-stat-label">Clients</span>
            </div>
          </div>
        </div>

        <div className="hero-image-wrapper">
          <div className="hero-image-glow"></div>
          <div className="hero-orbit hero-orbit-1">
            <span className="hero-orbit-dot hero-orbit-dot-1"></span>
          </div>
          <div className="hero-orbit hero-orbit-2">
            <span className="hero-orbit-dot hero-orbit-dot-2"></span>
          </div>
          <div className="hero-image-container">
            <img
              src="/images/portrait.png"
              alt="Omar Hossam — Full-Stack Web Developer"
              width={380}
              height={380}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
