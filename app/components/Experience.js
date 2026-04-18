'use client';

const experiences = [
  {
    date: 'Present',
    role: 'Full-Stack WordPress & Front-End Developer',
    description:
      'Developing performance-driven web applications using modern stacks like WordPress, React, and Next.js. Specializing in high-end design implementation.',
    active: true,
  },
  {
    date: '2023 – 2025',
    role: 'Lead WordPress Developer',
    description:
      'Directed the end-to-end development of complex e-commerce and corporate platforms. Optimized site architectures and integrated advanced dynamic features.',
  },
  {
    date: '2021 – 2023',
    role: 'WordPress & UX Developer',
    description:
      'Crafted custom themes and unique user experiences. Scaled from foundational training to executing professional-grade web solutions for diverse clients.',
  },
];

export default function Experience() {
  return (
    <section className="section experience" id="experience">
      <div className="section-inner">
        <div className="reveal">
          <span className="section-label">Experience</span>
          <h2 className="section-title">
            Professional <span>journey</span>
          </h2>
          <p className="section-subtitle">
            A concise timeline of growth from foundational training to leading full-stack web projects.
          </p>
        </div>

        <div className="timeline">
          {experiences.map((exp, i) => (
            <div key={i} className={`timeline-item reveal stagger-${i + 1} ${exp.active ? 'active' : ''}`}>
              <div className="timeline-dot"></div>
              <div className="timeline-card">
                <span className="timeline-date">{exp.date}</span>
                <h3 className="timeline-role">{exp.role}</h3>
                <p className="timeline-description">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
