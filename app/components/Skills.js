'use client';

const categories = [
  {
    title: 'CMS & Platforms',
    icon: '🌐',
    skills: ['WordPress', 'Shopify', 'Salla', 'Zid', 'Custom CMS'],
  },
  {
    title: 'Front-end',
    icon: '🎨',
    skills: ['HTML5', 'CSS3', 'SASS', 'JavaScript', 'Bootstrap', 'React.js', 'Next.js'],
  },
  {
    title: 'Back-end',
    icon: '⚙️',
    skills: ['PHP', 'API Integration', 'MySQL', 'Dynamic Forms'],
  },
  {
    title: 'Tools & Ecosystem',
    icon: '🛠️',
    skills: ['Git', 'cPanel', 'Elementor', 'WooCommerce', 'ACF'],
  },
];

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="section-inner">
        <div className="reveal">
          <span className="section-label">Skills</span>
          <h2 className="section-title">
            Technologies &amp; tools I <span>work with</span>
          </h2>
          <p className="section-subtitle">
            A comprehensive toolkit spanning CMS platforms, modern frameworks, and development tools.
          </p>
        </div>

        <div className="skills-categories">
          {categories.map((cat, catIdx) => (
            <div key={cat.title} className={`skills-category reveal stagger-${catIdx + 1}`}>
              <h3 className="skills-category-title">
                <span>{cat.icon}</span> {cat.title}
              </h3>
              <div className="skills-grid">
                {cat.skills.map((skill, i) => (
                  <div key={skill} className={`skill-card stagger-${i + 1}`}>
                    <span className="skill-card-icon"></span>
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
