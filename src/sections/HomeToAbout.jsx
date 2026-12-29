// Scroll-driven GSAP ScrollTrigger transition from Home to About.
// Animates only transform, opacity and clip-path.
// Desktop (when About fits the screen): pins Home + expanding rectangle + About over 1.5 screen heights.
// Mobile or tall About: pins only Home + expanding rectangle, then unpins so About scrolls normally.
// Reduced motion: displays About directly without pinning or animation.
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './HomeToAbout.css';

gsap.registerPlugin(ScrollTrigger);

// Exact reveal order requested for the About section elements.
const REVEAL_ORDER = ['heading', 'intro', 'numbers', 'timeline', 'buttons'];

// Off-white rectangle emerging from the bottom centre and expanding to fill the screen.
// Both strings use 4 inset values and 4 border-radius values for smooth interpolation.
const RECT_START = 'inset(96% 42% 0% 42% round 12px 12px 0px 0px)';
const RECT_END = 'inset(0% 0% 0% 0% round 0px 0px 0px 0px)';

function getNavbarHeight() {
  const navbar = document.querySelector('.navbar');
  return navbar ? navbar.offsetHeight : 80;
}

function HomeToAbout({ home, about }) {
  const wrapperRef = useRef(null);
  const stageRef = useRef(null);
  const curtainRef = useRef(null);
  const aboutLayerRef = useRef(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const stage = stageRef.current;
    const curtain = curtainRef.current;
    const aboutLayer = aboutLayerRef.current;

    if (!wrapper || !stage || !curtain || !aboutLayer) {
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      wrapper.classList.add('is-reduced-motion');
      return;
    }

    // Guards against stale callbacks (such as React StrictMode's first mount).
    let isMounted = true;
    let ctx = null;
    let activeTrigger = null;

    function getRevealElements() {
      return REVEAL_ORDER.map((key) =>
        aboutLayer.querySelector(`[data-about-reveal="${key}"]`)
      ).filter(Boolean);
    }

    function teardown() {
      if (ctx) {
        ctx.revert();
        ctx = null;
      }
      activeTrigger = null;
      aboutLayer.style.pointerEvents = '';
      wrapper.classList.remove('is-desktop-pinned', 'is-mobile-flow');
    }

    function setupAnimation() {
      if (!isMounted) {
        return;
      }

      teardown();

      // Measure natural About content height before applying pinned styles.
      const navbarHeight = getNavbarHeight();
      const availableHeight = window.innerHeight - navbarHeight;
      const isDesktopWidth = window.innerWidth > 900;
      const aboutInner = aboutLayer.querySelector('.about-inner');
      const neededHeight = aboutInner ? aboutInner.scrollHeight + 48 : aboutLayer.scrollHeight;
      const useUnifiedPin = isDesktopWidth && neededHeight <= availableHeight;

      wrapper.classList.add(useUnifiedPin ? 'is-desktop-pinned' : 'is-mobile-flow');

      ctx = gsap.context(() => {
        const revealElements = getRevealElements();

        if (useUnifiedPin) {
          // Ensure every block starts fully below the bottom edge of the Home screen.
          const getStartY = () => Math.max(window.innerHeight, 600);

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: wrapper,
              start: () => `top ${getNavbarHeight()}px`,
              end: '+=150%',
              pin: true,
              pinSpacing: true,
              scrub: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              // Let clicks pass through to Home until About is open on screen.
              onUpdate: (self) => {
                aboutLayer.style.pointerEvents = self.progress > 0.55 ? 'auto' : 'none';
              },
            },
          });

          activeTrigger = tl.scrollTrigger;

          // 1. Small off-white rectangle fades in at the bottom centre as scrolling starts.
          tl.fromTo(
            curtain,
            { opacity: 0, clipPath: RECT_START },
            { opacity: 1, clipPath: RECT_START, duration: 0.06, ease: 'none' },
            0
          );

          // 2. Rectangle expands smoothly upward and outward to fill the screen.
          tl.fromTo(
            curtain,
            { clipPath: RECT_START },
            { clipPath: RECT_END, duration: 0.56, ease: 'power2.inOut', immediateRender: false },
            0.05
          );

          // Fade in About's parallax background only after the rectangle opens over Home.
          const aboutBg = aboutLayer.querySelector('.about-bg');
          if (aboutBg) {
            tl.fromTo(
              aboutBg,
              { opacity: 0 },
              { opacity: 1, duration: 0.24, ease: 'none', immediateRender: true },
              0.44
            );
          }

          // 3. About text starts rising when the rectangle is about half open (~0.34).
          revealElements.forEach((element, index) => {
            tl.fromTo(
              element,
              { opacity: 0, y: getStartY },
              {
                opacity: 1,
                y: 0,
                duration: 0.24,
                ease: 'power2.out',
                immediateRender: true,
              },
              0.34 + index * 0.09
            );
          });

          // Force exact initial state when starting at the top of the page.
          if (window.scrollY === 0) {
            tl.progress(0, true);
          }
        } else {
          // Mobile or tall About: pin only Home + curtain, then let About scroll normally below.
          const curtainTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: stage,
              start: () => `top ${getNavbarHeight()}px`,
              end: '+=150%',
              pin: true,
              pinSpacing: true,
              scrub: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          activeTrigger = curtainTimeline.scrollTrigger;

          curtainTimeline.fromTo(
            curtain,
            { opacity: 0, clipPath: RECT_START },
            { opacity: 1, clipPath: RECT_START, duration: 0.08, ease: 'none' },
            0
          );

          curtainTimeline.fromTo(
            curtain,
            { clipPath: RECT_START },
            { clipPath: RECT_END, duration: 0.88, ease: 'power2.inOut', immediateRender: false },
            0.06
          );

          if (window.scrollY === 0) {
            curtainTimeline.progress(0, true);
          }

          // Scroll-linked staggered rise as About scrolls naturally beneath the pinned stage.
          revealElements.forEach((element, index) => {
            gsap.fromTo(
              element,
              { opacity: 0, y: () => Math.max(window.innerHeight * 0.28, 120) },
              {
                opacity: 1,
                y: 0,
                ease: 'power2.out',
                immediateRender: true,
                scrollTrigger: {
                  trigger: element,
                  start: 'top 96%',
                  end: () => `top ${Math.max(60 - index * 2, 44)}%`,
                  scrub: true,
                  invalidateOnRefresh: true,
                },
              }
            );
          });
        }
      }, wrapper);
    }

    // Clicking any #home link scrolls all the way to the top (past the GSAP pin spacer),
    // and clicking any #about link lands on the revealed About state on desktop.
    function handleAnchorClick(event) {
      const homeLink = event.target.closest('a[href="#home"]');
      if (homeLink) {
        event.preventDefault();
        window.scrollTo({
          top: 0,
          behavior: 'smooth',
        });
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', '#home');
        }
        return;
      }

      const aboutLink = event.target.closest('a[href="#about"]');
      if (!aboutLink || !activeTrigger || !wrapper.classList.contains('is-desktop-pinned')) {
        return;
      }

      event.preventDefault();
      window.scrollTo({
        top: activeTrigger.end,
        behavior: 'smooth',
      });
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, '', '#about');
      }
    }

    let resizeTimer;
    function handleResize() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (!isMounted) {
          return;
        }
        setupAnimation();
        ScrollTrigger.refresh();
      }, 150);
    }

    setupAnimation();
    document.addEventListener('click', handleAnchorClick);
    window.addEventListener('resize', handleResize);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!isMounted) {
          return;
        }
        setupAnimation();
        ScrollTrigger.refresh();
      });
    }

    return () => {
      isMounted = false;
      clearTimeout(resizeTimer);
      document.removeEventListener('click', handleAnchorClick);
      window.removeEventListener('resize', handleResize);
      teardown();
      wrapper.classList.remove('is-reduced-motion');
    };
  }, []);

  return (
    <div ref={wrapperRef} className="home-to-about">
      <div ref={stageRef} className="home-to-about-stage">
        <div className="home-to-about-home">{home}</div>

        {/* Expanding off-white rectangle (#F5F3EA) emerging from the bottom centre */}
        <div ref={curtainRef} className="home-to-about-curtain" aria-hidden="true" />
      </div>

      {/* Overlays the pinned stage on desktop; flows normally below stage on mobile/tall About */}
      <div ref={aboutLayerRef} className="home-to-about-about">
        {about}
      </div>
    </div>
  );
}

export default HomeToAbout;
