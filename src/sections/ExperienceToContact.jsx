// Scroll-driven building-squares transition behind Contact.
// First shows the off-white background with Contact text resting in place.
// As you scroll, #3D4F32 squares build downward from the top row behind the text,
// making the pale sage text appear engraved out of the blocks as they lock in.
// Desktop: 10 columns. Mobile: 5 columns. Skipped for reduced motion.
import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ExperienceToContact.css';

gsap.registerPlugin(ScrollTrigger);

// Deterministic pseudo-random offset (0..1) so timing feels organic and stays repeatable.
function getSquareJitter(row, col) {
  const value = Math.sin((row + 1) * 12.9898 + (col + 1) * 78.233) * 43758.5453;
  return value - Math.floor(value);
}

function ExperienceToContact({ children }) {
  const wrapperRef = useRef(null);
  const gridRef = useRef(null);
  const solidFillRef = useRef(null);

  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 768 : false
  );

  // Switch between 10 columns (desktop) and 5 columns (mobile).
  useEffect(() => {
    const query = window.matchMedia('(max-width: 768px)');
    function handleChange(event) {
      setIsMobile(event.matches);
    }

    setIsMobile(query.matches);
    query.addEventListener('change', handleChange);
    return () => query.removeEventListener('change', handleChange);
  }, []);

  const columns = isMobile ? 5 : 10;
  const rows = isMobile ? 8 : 6;

  // Build square metadata once per grid size.
  const squares = useMemo(() => {
    const list = [];
    for (let row = 0; row < rows; row += 1) {
      for (let col = 0; col < columns; col += 1) {
        list.push({
          id: `${row}-${col}`,
          row,
          col,
          jitter: getSquareJitter(row, col),
        });
      }
    }
    return list;
  }, [rows, columns]);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const grid = gridRef.current;
    const solidFill = solidFillRef.current;

    if (!wrapper || !grid || !solidFill) {
      return;
    }

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const squareElements = Array.from(grid.querySelectorAll('.build-square'));
      const contactColor =
        getComputedStyle(document.documentElement).getPropertyValue('--bg-contact').trim() ||
        getComputedStyle(squareElements[0]).backgroundColor;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapper,
          start: 'top 85%',
          end: 'bottom bottom',
          scrub: true,
          refreshPriority: -1,
          invalidateOnRefresh: true,
        },
      });

      // Animate every square behind the text: top rows first, slight random timing per row.
      squareElements.forEach((element, index) => {
        const meta = squares[index];
        const rowProgress = rows > 1 ? meta.row / (rows - 1) : 0;
        const startTime = rowProgress * 0.62 + meta.jitter * 0.08;

        tl.fromTo(
          element,
          {
            opacity: 0,
            y: -36,
            scale: 0.6,
            backgroundColor: contactColor,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            backgroundColor: contactColor,
            duration: 0.2,
            ease: 'power2.out',
          },
          startTime
        );
      });

      // Once filled, fade in the seamless solid #3D4F32 layer beneath the blocks.
      tl.fromTo(
        solidFill,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.06,
          ease: 'none',
        },
        0.92
      );
    });

    return () => mm.revert();
  }, [squares, rows]);

  return (
    <div ref={wrapperRef} className="exp-to-contact">
      {/* Layer 0: initial off-white background behind everything */}
      <div className="exp-to-contact-backdrop" aria-hidden="true" />

      {/* Layer 1: dark-green building squares grid rising and locking behind the text */}
      <div ref={gridRef} className="exp-to-contact-overlay" aria-hidden="true">
        <div ref={solidFillRef} className="exp-to-contact-solid" />
        <div
          className="exp-to-contact-grid"
          style={{
            gridTemplateColumns: `repeat(${columns}, 1fr)`,
            gridTemplateRows: `repeat(${rows}, 1fr)`,
          }}
        >
          {squares.map((square) => (
            <span key={square.id} className="build-square" />
          ))}
        </div>
      </div>

      {/* Layer 2: Contact text and form stay anchored right in place over the blocks */}
      <div className="exp-to-contact-content">{children}</div>
    </div>
  );
}

export default ExperienceToContact;
