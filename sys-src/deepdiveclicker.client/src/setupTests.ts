// Import jest-dom matchers - this adds custom matchers like toBeInTheDocument
import '@testing-library/jest-dom';

// Extend Jest matchers with jest-dom
import { expect } from '@jest/globals';

// Mock browser APIs that your game uses
Object.defineProperty(window, 'scrollY', {
  writable: true,
  configurable: true,
  value: 0
});

Object.defineProperty(window, 'innerHeight', {
  writable: true,
  configurable: true,
  value: 1024
});

Object.defineProperty(window, 'innerWidth', {
  writable: true,
  configurable: true,
  value: 1280
});

// Mock scroll event listener
Object.defineProperty(window, 'addEventListener', {
  writable: true,
  value: jest.fn()
});

Object.defineProperty(window, 'removeEventListener', {
  writable: true,
  value: jest.fn()
});

// Mock timers
Object.defineProperty(global, 'setInterval', {
  writable: true,
  value: jest.fn()
});

Object.defineProperty(global, 'clearInterval', {
  writable: true,
  value: jest.fn()
});

Object.defineProperty(global, 'setTimeout', {
  writable: true,
  value: jest.fn()
});

Object.defineProperty(global, 'clearTimeout', {
  writable: true,
  value: jest.fn()
});

// Mock console methods to reduce test noise
Object.assign(global.console, {
  log: jest.fn(),
  debug: jest.fn(),
  info: jest.fn(),
  warn: jest.fn(),
  error: jest.fn(),
});

// Mock Math.random for predictable tests
const mockMath = Object.create(global.Math);
mockMath.random = jest.fn(() => 0.5);
global.Math = mockMath;