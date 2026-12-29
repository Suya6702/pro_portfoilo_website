// Adds a subtle magnetic cursor-pull effect to every .button-pill button on desktop.
// Automatically works for buttons that appear dynamically (like project cards).
// Skipped on touch devices and when reduced motion is enabled.
import { useEffect } from 'react';
import gsap from 'gsap';

const MAGNET_STRENGTH = 0.28;
const MAX_PULL_PX = 14;

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export function useMagneticButtons() {
  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) {
      return;
    }

    let activeButton = null;

    function resetButton(button) {
      if (!button) {
        return;
      }
      gsap.to(button, {
        x: 0,
        y: 0,
        duration: 0.55,
        ease: 'elastic.out(1, 0.4)',
        overwrite: 'auto',
      });
    }

    function handlePointerMove(event) {
      const button = event.target.closest('.button-pill');

      // Moving off the previously hovered button springs it back to rest.
      if (activeButton && activeButton !== button) {
        resetButton(activeButton);
        activeButton = null;
      }

      if (!button || button.disabled) {
        return;
      }

      activeButton = button;

      const rect = button.getBoundingClientRect();
      const offsetX = event.clientX - (rect.left + rect.width / 2);
      const offsetY = event.clientY - (rect.top + rect.height / 2);

      const moveX = clamp(offsetX * MAGNET_STRENGTH, -MAX_PULL_PX, MAX_PULL_PX);
      const moveY = clamp(offsetY * MAGNET_STRENGTH, -MAX_PULL_PX, MAX_PULL_PX);

      gsap.to(button, {
        x: moveX,
        y: moveY,
        duration: 0.3,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    }

    function handlePointerLeave() {
      if (activeButton) {
        resetButton(activeButton);
        activeButton = null;
      }
    }

    document.addEventListener('pointermove', handlePointerMove);
    document.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      document.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
      if (activeButton) {
        gsap.set(activeButton, { clearProps: 'transform' });
      }
    };
  }, []);
}
