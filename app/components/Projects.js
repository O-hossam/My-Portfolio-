'use client';

const projects = [
  {
    title: 'Formora Egypt',
    description:
      'A refined furniture e-commerce platform featuring curated collections, product comparisons, and a seamless shopping experience for premium home decor.',
    tech: ['WordPress', 'WooCommerce', 'Elementor', 'PHP'],
    image: '/images/project-formora.png',
    url: 'https://formora-eg.com/',
  },
  {
    title: 'Nexus Home Cinema',
    description:
      'Luxury home entertainment design and installation showcase. Highlighting bespoke theater solutions with an immersive, dark-themed aesthetic.',
    tech: ['WordPress', 'Elementor', 'Custom CSS', 'PHP'],
    image: '/images/project-nexus.png',
    url: 'https://nexus-homecinema.com/',
  },
  {
    title: 'LX Perfumes',
    description:
      'High-end fragrance boutique website. Features sophisticated product displays and a localized shopping journey for luxury perfume enthusiasts.',
    tech: ['WordPress', 'WooCommerce', 'ACF', 'JavaScript'],
    image: '/images/project-lxperfumes.png',
    url: 'https://lxperfumes.com/',
  },
  {
    title: 'Muntiijuh Platform',
    description:
      'Digital business incubator and accelerator. A comprehensive platform supporting early-stage startups across 20+ countries with bilingual support.',
    tech: ['WordPress', 'Elementor', 'WPML', 'Custom CMS'],
    image: '/images/project-muntiijuh.png',
    url: 'https://muntiijuh.com/',
  },
];

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="section-inner">
        <div className="reveal">
          <span className="section-label">Projects</span>
          <h2 className="section-title">
            Selected <span>work</span>
          </h2>
          <p className="section-subtitle">
            Real-world projects developed for international clients, specializing in e-commerce and high-performance business platforms.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <div key={i} className={`project-card reveal-scale stagger-${i + 1}`}>
              <div className="project-image">
                <img src={project.image} alt={project.title} loading="lazy" />
                <div className="project-image-overlay"></div>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-live-btn"
                >
                  Live Preview →
                </a>
              </div>
              <div className="project-info">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((t) => (
                    <span key={t} className="project-tech-badge">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
