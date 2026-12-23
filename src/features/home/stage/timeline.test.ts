import { describe, expect, it } from 'vitest';
import { STEPS, layerAt, layerBox } from './timeline';
describe('layerBox', () => {
  it.each([
    [390, 844],
    [360, 640],
    [912, 917],
    [1024, 900],
    [768, 1024],
  ])('stacks the copy under the layers at %ix%i', (width, height) => {
    const box = layerBox(width, height);
    expect(box.stacked).toBe(true);
    expect(box.top).toBeGreaterThanOrEqual(80);
    expect(box.copyTop).toBeGreaterThan(box.top + box.height);
    expect(box.copyTop).toBeLessThan(height * 0.6);
  });
  it.each([
    [1440, 900],
    [1280, 720],
    [1920, 1080],
  ])('keeps them side by side at %ix%i', (width, height) => {
    expect(layerBox(width, height).stacked).toBe(false);
  });
});
describe('layerAt', () => {
  it('reaches each layer at its own step', () => {
    STEPS.layers.forEach((step, i) => expect(layerAt(step)).toBeCloseTo(i));
    expect(layerAt(0)).toBe(0);
    expect(layerAt(9)).toBe(3);
    expect(layerAt(4.65)).toBeCloseTo(0.5);
  });
});
