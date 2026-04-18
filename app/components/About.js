'use client';
import { useEffect, useRef, useState } from 'react';

const skills = [
  { name: 'WordPress Development', percent: 95 },
  { name: 'Front-End (React / Next.js)', percent: 90 },
  { name: 'Shopify / Salla / Zid', percent: 85 },
  { name: 'PHP & API Integration', percent: 88 },
  { name: 'UI/UX & Performance', percent: 82 },
];

export default function About() {
  const [animated, setAnimated] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimated(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section about" id="about" ref={sectionRef}>
      <div className="section-inner">
        <div className="reveal">
          <span className="section-label">About Me</span>
          <h2 className="section-title">
            Passionate developer building <span>digital experiences</span>
          </h2>
        </div>

        <div className="about-grid">
          <div className="about-text reveal-left">
            <p>
              I&apos;m Omar Hossam, a Full-Stack Web Developer with over 3 years of experience
              building high-performance websites and web applications. I specialize in WordPress,
              Shopify, Salla, Zid, and modern front-end technologies.
            </p>
            <p>
              Throughout my career, I&apos;ve worked with agencies and real clients, delivering
              custom solutions that prioritize performance, SEO, and user experience. From custom
              WordPress themes and plugins to complete e-commerce platforms, I build it all.
            </p>
            <p>
              Currently working as a WordPress &amp; Front-End Developer, leveraging React and
              Next.js to create fast, scalable, and conversion-focused digital products.
            </p>
            <div className="about-highlight">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              Focused on performance, SEO optimization, and custom solutions
            </div>
          </div>

          <div className="about-skills-bars reveal-right">
            {skills.map((skill) => (
              <div key={skill.name} className="skill-bar">
                <div className="skill-bar-header">
                  <span className="skill-bar-name">{skill.name}</span>
                  <span className="skill-bar-percent">{skill.percent}%</span>
                </div>
                <div className="skill-bar-track">
                  <div
                    className={`skill-bar-fill ${animated ? 'animated' : ''}`}
                    style={{ width: animated ? `${skill.percent}%` : '0%' }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
