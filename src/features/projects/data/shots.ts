const files = import.meta.glob<string>(
  '../../../assets/projects/shots/*.webp',
  { eager: true, query: '?url', import: 'default' },
);
export function shotUrl(src: string): string {
  const url = files[`../../../assets/projects/shots/${src}.webp`];
  if (!url) throw new Error(`Unknown project capture: ${src}`);
  return url;
}
