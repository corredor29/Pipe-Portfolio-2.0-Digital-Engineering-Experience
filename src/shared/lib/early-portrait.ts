/** Retira la foto que el HTML muestra mientras llega el código. */
export function removeEarlyPortrait() {
  document.getElementById('early-portrait')?.remove();
}
