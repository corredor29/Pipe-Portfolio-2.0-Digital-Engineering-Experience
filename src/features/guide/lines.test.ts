import { describe, expect, it } from 'vitest';
import { lineFor, spotOf } from './lines';

const el = (html: string) => {
  const box = document.createElement('div');
  box.innerHTML = html;
  return box.querySelector('[data-here]');
};

describe('where the visitor is', () => {
  it('names the project or the game under the middle of the screen', () => {
    expect(
      spotOf(
        el('<article class="world" id="smart"><p data-here></p></article>'),
        2000,
        800,
      ),
    ).toBe('world:smart');
    expect(
      spotOf(
        el('<div class="ride-game game-nexus"><b data-here></b></div>'),
        2000,
        800,
      ),
    ).toBe('game:nexus');
    expect(
      spotOf(
        el('<section class="minis"><i data-here></i></section>'),
        2000,
        800,
      ),
    ).toBe('minis');
  });

  it('steps aside on the cover, inside the pipe and at the contact form', () => {
    const tour = '<div class="track"><p data-here></p></div>';
    expect(spotOf(el(tour), 100, 800)).toBeNull();
    expect(spotOf(el(tour), 2000, 800)).toBe('kodetto');
    expect(
      spotOf(
        el('<section class="ride"><p data-here></p></section>'),
        2000,
        800,
      ),
    ).toBeNull();
    expect(
      spotOf(
        el('<section class="contact-section"><p data-here></p></section>'),
        2000,
        800,
      ),
    ).toBeNull();
    expect(spotOf(null, 2000, 800)).toBeNull();
  });
});

describe('what the hedgehog says', () => {
  it('has a line in both languages for every place', () => {
    for (const spot of [
      'kodetto',
      'world:smart',
      'world:nexus',
      'world:pingpong',
      'world:jarvis',
      'game:smart',
      'game:nexus',
      'game:pingpong',
      'minis',
      'lab',
    ]) {
      const es = lineFor(spot, 'es');
      const en = lineFor(spot, 'en');
      expect(es.length, spot).toBeGreaterThan(8);
      expect(en, spot).not.toBe(es);
    }
  });

  it('names any other project by its real name', () => {
    expect(lineFor('world:jarvis', 'es')).toContain('Jarvis');
  });
});
