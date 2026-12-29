// Experience section: vertical scroll-drawn timeline, newest first.
// Timeline line draws downward with scroll, each entry fades/rises and its dot fills dark green.
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { experienceContent } from '../content.js';
import './Experience.css';

gsap.registerPlugin(ScrollTrigger);

function Experience() {
  const sectionRef = useRef(null);
  const timelineRef = useRef(null);
  const lineFillRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const timeline = timelineRef.current;
    const lineFill = lineFillRef.current;
    if (!section || !timeline || !lineFill) {
      return;
    }

    const mm = gsap.matchMedia();

    // Animate line drawing and entry reveals only when reduced motion is off.
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        lineFill,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timeline,
            start: 'top 72%',
            end: 'bottom 72%',
            scrub: true,
            refreshPriority: -1,
            invalidateOnRefresh: true,
          },
        }
      );

      const entries = timeline.querySelectorAll('.experience-entry');
      entries.forEach((entry) => {
        const content = entry.querySelector('.experience-content');
        const dot = entry.querySelector('.experience-dot');

        gsap.fromTo(
          content,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: entry,
              start: 'top 72%',
              toggleActions: 'play none none reverse',
              refreshPriority: -1,
              onEnter: () => dot && dot.classList.add('is-reached'),
              onLeaveBack: () => dot && dot.classList.remove('is-reached'),
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  const items = experienceContent.items || [];

  return (
    <section id={experienceContent.id} ref={sectionRef} className="experience-section">
      <div className="container">
        <header className="experience-header">
          <h2 className="experience-heading">{experienceContent.title}</h2>
        </header>

        <div ref={timelineRef} className="experience-timeline">
          {/* Shared vertical track and dark-green progress line */}
          <div className="experience-rail" aria-hidden="true">
            <span className="experience-rail-track" />
            <span ref={lineFillRef} className="experience-rail-fill" />
          </div>

          {items.map((item, index) => (
            <article key={`${item.company}-${item.dates}-${index}`} className="experience-entry">
              <div className="experience-meta">
                <p className="experience-dates">{item.dates}</p>
                {item.location && <p className="experience-location">{item.location}</p>}
              </div>

              <div className="experience-node" aria-hidden="true">
                <span className="experience-dot" />
              </div>

              <div className="experience-content">
                <div className="experience-title-block">
                  <h3 className="experience-role">{item.role}</h3>
                  <p className="experience-company">{item.company}</p>
                </div>

                {Array.isArray(item.points) && item.points.length > 0 && (
                  <ul className="experience-points">
                    {item.points.map((point) => (
                      <li key={point} className="experience-point">
                        {point}
                      </li>
                    ))}
                  </ul>
                )}

                {Array.isArray(item.tags) && item.tags.length > 0 && (
                  <ul className="experience-tags">
                    {item.tags.map((tag) => (
                      <li key={tag} className="experience-tag">
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
