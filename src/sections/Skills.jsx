// Skills section: 4-column desktop bento grid with pill tags and background image parallax.
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { skillsContent } from '../content.js';
import './Skills.css';

gsap.registerPlugin(ScrollTrigger);

function Skills() {
  const sectionRef = useRef(null);
  const bgImageRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bgImage = bgImageRef.current;
    const grid = gridRef.current;

    if (!section || !bgImage || !grid) {
      return;
    }

    function handleImageLoad() {
      ScrollTrigger.refresh();
    }

    if (bgImage.complete) {
      ScrollTrigger.refresh();
    } else {
      bgImage.addEventListener('load', handleImageLoad);
    }

    const mm = gsap.matchMedia();

    // Background image parallax only on desktop/tablet when reduced motion is off.
    // yPercent -20 to 20 with height 150%, top -25% and static scale 1.14 prevents any gaps.
    mm.add('(min-width: 769px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        bgImage,
        { yPercent: -20, scale: 1.14 },
        {
          yPercent: 20,
          scale: 1.14,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
            refreshPriority: -1,
            invalidateOnRefresh: true,
          },
        }
      );
    });

    // Staggered card fade and rise entrance (skipped when reduced motion is on).
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const cards = grid.querySelectorAll('.skill-card');

      gsap.fromTo(
        cards,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: grid,
            start: 'top 86%',
            once: true,
            refreshPriority: -1,
          },
        }
      );
    });

    return () => {
      bgImage.removeEventListener('load', handleImageLoad);
      mm.revert();
    };
  }, []);

  return (
    <section id={skillsContent.id} ref={sectionRef} className="skills-section">
      {/* Parallax background image with light #DEE1C9 overlay clipped to the section */}
      <div className="skills-bg" aria-hidden="true">
        <img
          ref={bgImageRef}
          src={skillsContent.backgroundImage.src}
          alt=""
          className="skills-bg-image"
        />
        <div className="skills-bg-overlay" />
      </div>

      <div className="container skills-content">
        <header className="skills-header">
          <h2 className="skills-heading">{skillsContent.title}</h2>
          <p className="skills-subtitle">{skillsContent.subtitle}</p>
        </header>

        <div ref={gridRef} className="skills-grid">
          {skillsContent.cards.map((card, index) => (
            <article
              key={card.id}
              className={`skill-card ${card.featured ? 'skill-card-featured' : 'skill-card-outlined'}`}
            >
              <div className="skill-card-top">
                <span className="skill-card-index">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="skill-card-title">{card.title}</h3>
              </div>

              <ul className="skill-tags">
                {card.items.map((skill) => (
                  <li key={skill} className="skill-tag">
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
