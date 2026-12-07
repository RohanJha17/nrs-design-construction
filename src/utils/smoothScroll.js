let currentRafId = null;
let programmaticScrollUntil = 0;

export function isProgrammaticScrolling() {
  return Date.now() < programmaticScrollUntil;
}

export function cancelSmoothScroll() {
  if (currentRafId !== null) {
    window.cancelAnimationFrame(currentRafId);
    currentRafId = null;
  }
  programmaticScrollUntil = 0;
}

/**
 * Smoothly scrolls to a target Y position using an immediate-start easeOutQuart curve
 * so clicking any nav link responds instantaneously while still gliding smoothly.
 */
export function smoothScrollTo(targetY, duration = 680) {
  cancelSmoothScroll();

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    window.scrollTo({ top: targetY, behavior: 'instant' });
    return;
  }

  const startY = window.scrollY;
  const distance = targetY - startY;
  if (Math.abs(distance) < 2) return;

  let startTime = null;
  programmaticScrollUntil = Date.now() + duration + 60;

  // Cancel smooth scroll immediately if user manually scrolls/touches
  const stopOnUserInput = () => {
    cancelSmoothScroll();
    cleanupListeners();
  };

  const cleanupListeners = () => {
    window.removeEventListener('wheel', stopOnUserInput);
    window.removeEventListener('touchstart', stopOnUserInput);
  };

  window.addEventListener('wheel', stopOnUserInput, { passive: true, once: true });
  window.addEventListener('touchstart', stopOnUserInput, { passive: true, once: true });

  // easeOutCubic: starts moving immediately on click, decelerates smoothly at destination
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

  const step = (timestamp) => {
    if (startTime === null) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = easeOutCubic(progress);

    window.scrollTo({ top: startY + distance * eased, behavior: 'instant' });

    if (progress < 1) {
      currentRafId = window.requestAnimationFrame(step);
    } else {
      currentRafId = null;
      programmaticScrollUntil = 0;
      cleanupListeners();
    }
  };

  currentRafId = window.requestAnimationFrame(step);
}

export function smoothScrollToId(id, duration = 680) {
  if (!id || id === 'home') {
    smoothScrollTo(0, duration);
    return true;
  }

  const el = document.getElementById(id);
  if (!el) return false;

  const navOffset = window.innerWidth >= 768 ? 80 : 68;
  const targetY = Math.max(0, el.getBoundingClientRect().top + window.scrollY - navOffset);
  smoothScrollTo(targetY, duration);
  return true;
}
