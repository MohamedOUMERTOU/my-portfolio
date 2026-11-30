import "@testing-library/jest-dom";

// jsdom lacks these browser APIs, which the animations rely on
window.matchMedia =
  window.matchMedia ||
  ((query) => ({
    matches: query.includes("reduce"), // behave as "reduced motion": no animation timers in tests
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
  }));

window.ResizeObserver =
  window.ResizeObserver ||
  class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };

window.scrollTo = () => {};
