/**
 * @jest-environment jsdom
 */

import { generateText, createElement } from './util.js';

test('should output name and age', () => {
  const text = generateText('Max', 30);
  expect(text).toBe('Max (30 years old)');
});

test('should output data-less text', () => {
  const text = generateText('', null);
  expect(text).toBe(' (null years old)');
});

test('should create a valid element with text and class', () => {
  const element = createElement('li', 'Test User', 'user-item');

  expect(element.tagName).toBe('LI');
  expect(element.textContent).toBe('Test User');
  expect(element.classList.contains('user-item')).toBe(true);
});
