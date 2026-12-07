const images = import.meta.glob<string>('/src/assets/projects/*', {
  eager: true,
  query: '?url',
  import: 'default',
});
export function imageUrl(filename: string): string | undefined {
  return images[`/src/assets/projects/${filename}`];
}
