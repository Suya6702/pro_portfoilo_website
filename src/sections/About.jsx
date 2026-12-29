// About section: heading, intro, key numbers, timeline and action buttons.
// Includes a slow-moving background parallax image layer behind the content.
// Each text block keeps data-about-reveal for HomeToAbout.jsx's staggered entrance.
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { aboutContent } from '../content.js';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

function About() {
  const sectionRef = useRef(null);
  const bgImageRef = useRef(null);

  // Background parallax (desktop only, skipped for reduced motion).
  useEffect(() => {
    const section = sectionRef.current;
    const bgImage = bgImageRef.current;
    if (!section || !bgImage) {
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

    mm.add('(min-width: 769px) and (prefers-reduced-motion: no-preference)', () => {
      // Wait one frame so HomeToAbout finishes adding its pin-spacer first.
      let tween = null;
      const rafId = requestAnimationFrame(() => {
        const pinSpacer = section.closest('.pin-spacer');
        const triggerElement = pinSpacer || section;

        tween = gsap.fromTo(
          bgImage,
          { yPercent: -20, scale: 1.14 },
          {
            yPercent: 20,
            scale: 1.14,
            ease: 'none',
            scrollTrigger: {
              trigger: triggerElement,
              start: pinSpacer ? 'top top' : 'top bottom',
              end: 'bottom top',
              scrub: true,
              refreshPriority: -1,
              invalidateOnRefresh: true,
            },
          }
        );

        ScrollTrigger.refresh();
      });

      return () => {
        cancelAnimationFrame(rafId);
        if (tween) {
          if (tween.scrollTrigger) {
            tween.scrollTrigger.kill();
          }
          tween.kill();
        }
      };
    });

    return () => {
      bgImage.removeEventListener('load', handleImageLoad);
      mm.revert();
    };
  }, []);

  return (
    <section id={aboutContent.id} ref={sectionRef} className="about-section">
      {/* Parallax background image layer behind the text */}
      <div className="about-bg" aria-hidden="true">
        {/* <img
          ref={bgImageRef}
          src={aboutContent.backgroundImage.src}
          alt=""
          className="about-bg-image"
        /> */}
        <div className="about-bg-overlay" />
      </div>

      <div className="container about-inner">
        <div className="about-left">
          <h2 className="about-heading" data-about-reveal="heading">
            {aboutContent.title}
          </h2>

          <p className="about-intro" data-about-reveal="intro">
            {aboutContent.intro}
          </p>

          <dl className="about-numbers" data-about-reveal="numbers">
            {aboutContent.numbers.map((item) => (
              <div key={item.label} className="about-stat">
                <dt className="about-stat-value">{item.value}</dt>
                <dd className="about-stat-label">{item.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="about-right">
          <ol className="about-timeline" data-about-reveal="timeline">
            {aboutContent.timeline.map((entry) => (
              <li key={`${entry.period}-${entry.role}`} className="about-timeline-item">
                <span className="about-timeline-period">{entry.period}</span>
                <h3 className="about-timeline-role">{entry.role}</h3>
                <p className="about-timeline-detail">{entry.detail}</p>
              </li>
            ))}
          </ol>

          <div className="about-buttons" data-about-reveal="buttons">
            {aboutContent.buttons.map((button) => (
              <a
                key={button.label}
                href={button.href}
                className={`button-pill ${button.variant === 'solid' ? 'button-solid' : 'button-outline'
                  }`}
              >
                {button.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
