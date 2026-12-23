import { describe, it, expect, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { projects } from '@/shared/components/tech/features/projects/data/projects.data';
import { Ball } from '@/shared/components/tech/Ball';
import { Pile } from '@/shared/components/tech/Pile';
import { TECH } from '@/shared/components/tech/tech.data';
const names = TECH.map((tech) => tech.name);
describe('Technology pile', () => {
  it('lists 24 distinct technologies and leaves PHP out', () => {
    expect(new Set(names).size).toBe(24);
    expect(names).toHaveLength(24);
    expect(names).not.toContain('PHP');
  });
  it('covers every technology used by the large projects', () => {
    for (const project of projects.filter((p) => p.tier !== 'mini'))
      for (const name of project.technologies)
        expect(names, project.id).toContain(name);
  });
  it('shows every ball without animating when motion is off', () => {
    const frame = vi.spyOn(window, 'requestAnimationFrame');
    const { container } = render(
      <Pile lit={['Oracle']} active still onPick={() => {}} />,
    );
    expect(container.querySelectorAll('.ball')).toHaveLength(24);
    expect(container.querySelector('[data-name="Oracle"]')).toHaveClass('on');
    expect(frame).not.toHaveBeenCalled();
  });
  it('reports the technology under the mouse', () => {
    const onPick = vi.fn();
    const { container } = render(
      <Pile lit={[]} active still onPick={onPick} />,
    );
    fireEvent.pointerEnter(container.querySelector('[data-name="Oracle"]')!, {
      pointerType: 'mouse',
    });
    expect(onPick).toHaveBeenCalledWith('Oracle', 'mouse');
  });
  it('lets a finger scroll the page vertically over the pile', () => {
    expect(readFileSync('src/shared/components/tech/tech.css', 'utf8')).toMatch(
      /\.ball \{[^}]*touch-action: pan-y/,
    );
  });
  it('draws a single ball for project pages', () => {
    render(<Ball name="C#" />);
    expect(screen.getByTitle('C#')).toHaveTextContent('C#');
  });
});
