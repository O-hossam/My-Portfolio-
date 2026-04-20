'use client';

export default function Resume() {
  return (
    <section className="section resume" id="resume">
      <div className="section-inner">
        <div className="reveal">
          <span className="section-label">Resume</span>
          <h2 className="section-title">
            Download My <span>Resume</span>
          </h2>
        </div>

        <div className="resume-content reveal">
          <div className="resume-card">
            <div className="resume-icon">📄</div>
            <h3>My Professional CV</h3>
            <p>
              Get a comprehensive overview of my skills, experience, education, and projects.
              Available as a downloadable PDF document.
            </p>

            <a
              href="/Omar Hossam-nawar.pdf"
              download="Omar Hossam-nawar.pdf"
              className="resume-btn"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
              Download CV (PDF)
            </a>

          </div>
        </div>
      </div>
    </section>
  );
}