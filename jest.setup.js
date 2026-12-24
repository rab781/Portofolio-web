require('@testing-library/jest-dom');

// jsdom has no ResizeObserver; components that only measure layout can do without one in tests
global.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
};
