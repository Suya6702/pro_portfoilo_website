// Top navigation bar with centred links, a "Get Started" outline pill button,
// and a scroll-linked animation that moves Home's "Suyash Ghunake" text into the navbar left (desktop).
import { useEffect, useRef, useState } from 'react';
import { navContent, navLinks, siteInfo } from '../content.js';
import './Navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const slotRef = useRef(null);
  const brandRef = useRef(null);

  // Move and scale the Home name smoothly into the left slot of the navbar while scrolling.
  useEffect(() => {
    const slotElement = slotRef.current;
    const brandElement = brandRef.current;
    const homeNameElement = document.querySelector('.home-name');

    if (!slotElement || !brandElement || !homeNameElement) {
      return;
    }

    const desktopQuery = window.matchMedia('(min-width: 901px)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function resetToMobile() {
      homeNameElement.style.visibility = '';
      brandElement.style.opacity = '';
      brandElement.style.transform = '';
      brandElement.style.fontSize = '';
      brandElement.style.fontWeight = '';
      brandElement.style.letterSpacing = '';
      brandElement.style.pointerEvents = '';
    }

    let cachedStart = null;

    function measureStartRect() {
      // Measure only when unpinned (top of page) or before ScrollTrigger applies fixed positioning.
      const homeRect = homeNameElement.getBoundingClientRect();
      const homeStyle = window.getComputedStyle(homeNameElement);
      const startFontSize = parseFloat(homeStyle.fontSize) || 12;
      cachedStart = {
        x: homeRect.left,
        y: homeRect.top + window.scrollY + (homeRect.height - startFontSize) / 2,
        fontSize: startFontSize,
      };
    }

    function updateBrandPosition() {
      if (!desktopQuery.matches) {
        resetToMobile();
        return;
      }

      if (!cachedStart || window.scrollY === 0) {
        measureStartRect();
      }

      const { x: startX, y: startY, fontSize: startFontSize } = cachedStart;

      // Measure the target left slot inside the sticky navbar.
      const slotRect = slotElement.getBoundingClientRect();
      const endFontSize = Math.min(Math.max(window.innerWidth * 0.0155, 19), 24);
      const endX = slotRect.left;
      const endY = slotRect.top + (slotRect.height - endFontSize) / 2;

      // Finish docking right when the Home text reaches navbar height.
      const scrollDistance = Math.max(startY - endY, 1);
      const progress = reducedMotion
        ? window.scrollY >= scrollDistance ? 1 : 0
        : Math.min(Math.max(window.scrollY / scrollDistance, 0), 1);

      const currentX = startX + (endX - startX) * progress;
      const currentY = startY + (endY - startY) * progress;
      const currentFontSize = startFontSize + (endFontSize - startFontSize) * progress;
      const currentWeight = Math.round(600 + 100 * progress);
      const currentSpacing = 0.14 + (-0.02 - 0.14) * progress;

      // Hide the static Home text on desktop so only the flying copy is visible.
      homeNameElement.style.visibility = 'hidden';

      brandElement.style.opacity = '1';
      brandElement.style.pointerEvents = 'auto';
      brandElement.style.fontSize = `${currentFontSize}px`;
      brandElement.style.fontWeight = String(currentWeight);
      brandElement.style.letterSpacing = `${currentSpacing}em`;
      brandElement.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
    }

    function handleResize() {
      cachedStart = null;
      updateBrandPosition();
    }

    updateBrandPosition();
    window.addEventListener('scroll', updateBrandPosition, { passive: true });
    window.addEventListener('resize', handleResize);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        cachedStart = null;
        updateBrandPosition();
      });
    }

    return () => {
      window.removeEventListener('scroll', updateBrandPosition);
      window.removeEventListener('resize', handleResize);
      resetToMobile();
    };
  }, []);

  // Close the mobile dropdown after choosing a section.
  function handleLinkClick() {
    setMenuOpen(false);
  }

  return (
    <>
      <header className="navbar">
        <div className="container navbar-inner">
          {/* Left slot reserves space on desktop and marks where the name docks */}
          <div ref={slotRef} className="navbar-brand-slot" aria-hidden="true" />

          {/* Mobile menu button (hidden on desktop) */}
          <button
            type="button"
            className="navbar-toggle"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? navContent.closeMenuAriaLabel : navContent.openMenuAriaLabel}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className="navbar-toggle-line" />
            <span className="navbar-toggle-line" />
          </button>

          <nav
            className={`navbar-links ${menuOpen ? 'is-open' : ''}`}
            aria-label={navContent.navAriaLabel}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="navbar-link"
                onClick={handleLinkClick}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="navbar-action">
            <a
              href={navContent.ctaButton.href}
              className="button-pill button-outline navbar-cta"
              onClick={handleLinkClick}
            >
              {navContent.ctaButton.label}
            </a>
          </div>
        </div>
      </header>

      {/* Desktop floating brand name that glides from Home into the navbar left slot */}
      <a
        ref={brandRef}
        href="#home"
        className="navbar-brand"
        onClick={handleLinkClick}
      >
        {siteInfo.name}
      </a>
    </>
  );
}

export default Navbar;
