const configuredUrl =
  import.meta.env.VITE_SITE_URL || 'https://portafoliopipecor.netlify.app';
const siteUrl = new URL(configuredUrl);
if (!['http:', 'https:'].includes(siteUrl.protocol))
  throw new Error('VITE_SITE_URL must be an HTTP(S) URL');
export const env = Object.freeze({
  siteUrl: siteUrl.origin,
  web3formsAccessKey: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim() || '',
});
