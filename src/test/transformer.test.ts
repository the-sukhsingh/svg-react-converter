import * as assert from 'assert';
import { transform } from '../transformer';

suite('Transformer Test Suite', () => {
  test('converts kebab-case to camelCase', () => {
    const svg = '<svg stroke-width="1"></svg>';
    const expected = '<svg strokeWidth="1"></svg>';
    assert.strictEqual(transform(svg), expected);
  });

  test('converts class to className', () => {
    const svg = '<svg class="my-class"></svg>';
    const expected = '<svg className="my-class"></svg>';
    assert.strictEqual(transform(svg), expected);
  });

  test('removes xmlns attribute', () => {
    const svg = '<svg xmlns="http://www.w3.org/2000/svg"></svg>';
    const expected = '<svg></svg>';
    assert.strictEqual(transform(svg), expected);
  });

  test('removes comments', () => {
    const svg = '<!-- comment --><svg></svg>';
    const expected = '<svg></svg>';
    assert.strictEqual(transform(svg), expected);
  });

  test('handles multiple attributes', () => {
    const svg = '<svg stroke-width="1" fill-rule="evenodd" class="my-class"></svg>';
    const expected = '<svg strokeWidth="1" fillRule="evenodd" className="my-class"></svg>';
    assert.strictEqual(transform(svg), expected);
  });

  test('handles nested elements', () => {
    const svg = '<svg><g stroke-width="1"><path d="..."></path></g></svg>';
    const expected = '<svg><g strokeWidth="1"><path d="..."></path></g></svg>';
    assert.strictEqual(transform(svg), expected);
  });

  test('does not modify already camelCased attributes', () => {
    const svg = '<svg strokeWidth="1"></svg>';
    const expected = '<svg strokeWidth="1"></svg>';
    assert.strictEqual(transform(svg), expected);
  });
});
