// Home hero section: huge "AI ENGINEER" headline, bottom-anchored portrait in front,
// left intro block and right focus items list with minimal line icons.
import { homeContent } from '../content.js';
import './Home.css';

// Small inline monoline icons (no external UI library needed).
function FocusIcon({ type }) {
  if (type === 'search') {
    return (
      <svg
        className="home-focus-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="7" />
        <line x1="20" y1="20" x2="16.2" y2="16.2" />
      </svg>
    );
  }

  if (type === 'layers') {
    return (
      <svg
        className="home-focus-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polygon points="12 3 3 8 12 13 21 8 12 3" />
        <polyline points="3 12.5 12 17.5 21 12.5" />
        <polyline points="3 17 12 22 21 17" />
      </svg>
    );
  }

  return (
    <svg
      className="home-focus-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="6" rx="1.5" />
      <rect x="3" y="14" width="18" height="6" rx="1.5" />
      <circle cx="7" cy="7" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="7" cy="17" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function Home() {
  return (
    <section id="home" className="home">
      <div className="container home-inner">
        {/* Giant uppercase display headline positioned behind the portrait */}
        <h1 className="home-headline">{homeContent.headline}</h1>

        {/* Three-column desktop stage; stacks cleanly as portrait -> intro -> items on mobile */}
        <div className="home-stage">
          <div className="home-intro">
            <p className="home-name">{homeContent.name}</p>
            <h2 className="home-subtitle">{homeContent.subtitle}</h2>
            <p className="home-description">{homeContent.description}</p>
            <div className="home-cta">
              <a href={homeContent.ctaButton.href} className="button-pill button-solid">
                {homeContent.ctaButton.label}
              </a>
            </div>
          </div>

          <div className="home-portrait">
            <img
              src={homeContent.portrait.src}
              alt={homeContent.portrait.alt}
              className="home-portrait-image"
            />
          </div>

          <ul className="home-focus">
            {homeContent.focusItems.map((item) => (
              <li key={item.id} className="home-focus-item">
                <FocusIcon type={item.icon} />
                <span className="home-focus-label">{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Home;
