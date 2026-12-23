/** Ejecuta algo cuando la pantalla de carga de index.html ya se fue. */
export function afterLoader(run: () => void): () => void {
  if (!document.getElementById('loader')) {
    run();
    return () => {};
  }
  window.addEventListener('loader:gone', run, { once: true });
  return () => window.removeEventListener('loader:gone', run);
}
