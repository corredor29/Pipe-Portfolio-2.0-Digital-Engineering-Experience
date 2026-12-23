import type { Plugin } from 'vite';
/**
 * La portada pide su código y su foto en cuanto llega el HTML, sin esperar al
 * paquete principal. Las demás páginas no descargan nada de esto.
 */
export function preloadHome(): Plugin {
  return {
    name: 'preload-home',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(_html, { bundle, filename }) {
        // El laboratorio compila otra página, sin portada.
        if (!bundle || !/[\\/]index\.html$/.test(filename)) return;
        const files = Object.values(bundle);
        const home = files.find(
          (file) =>
            file.type === 'chunk' &&
            file.facadeModuleId?.endsWith('/pages/HomePage.tsx'),
        );
        if (home?.type !== 'chunk') throw new Error('Home chunk not found');
        const asset = (name: RegExp) => {
          const found = files.find(({ fileName }) => name.test(fileName));
          if (!found) throw new Error(`Missing ${name}`);
          return `/${found.fileName}`;
        };
        const scripts = [home.fileName, ...home.imports]
          .filter((name) => !/\/index-/.test(name))
          .map((name) => ({ rel: 'modulepreload', href: `/${name}` }));
        const styles = files
          .filter(({ fileName }) =>
            /\/(HomePage|Ball|projects|pages)-[^/]+\.css$/.test(fileName),
          )
          .map(({ fileName }) => ({
            rel: 'preload',
            as: 'style',
            crossorigin: '',
            href: `/${fileName}`,
          }));
        const [small, medium, large] = [640, 1100, 1820].map((width) =>
          asset(new RegExp(`/pipe-${width}-[^/]+\\.webp$`)),
        );
        const links = [
          {
            rel: 'preload',
            as: 'font',
            type: 'font/woff2',
            crossorigin: '',
            href: asset(/league-gothic-latin-400-normal-[^/]+\.woff2$/),
          },
          ...scripts,
          ...styles,
        ];
        const css =
          '#early-portrait{position:absolute;inset:0;z-index:0;overflow:hidden;pointer-events:none}#early-portrait img{position:absolute;max-width:none;left:58vw;bottom:0;height:min(86vh,54vw);width:auto;transform:translateX(-58.7%)}@media(max-width:760px),(max-aspect-ratio:1/1){#early-portrait img{left:79.4vw;height:min(52vh,116vw);bottom:24vh}}@media(min-width:600px) and (max-aspect-ratio:1/1){#early-portrait img{left:74.3vw}}';
        const portrait = {
          alt: '',
          width: '1820',
          height: '1945',
          fetchpriority: 'high',
          sizes: '(max-width: 760px) 90vw, 50vw',
          srcset: `${small} 640w, ${medium} 1100w, ${large} 1820w`,
        };
        return [
          {
            tag: 'script',
            injectTo: 'head',
            children: `if(location.pathname==='/')for(const a of ${JSON.stringify(links)}){const l=document.createElement('link');for(const k in a)l.setAttribute(k,a[k]);document.head.append(l)}`,
          },
          { tag: 'style', injectTo: 'head', children: css },
          {
            // La foto se ve ya; Portrait.tsx la retira al pintar la definitiva.
            tag: 'script',
            injectTo: 'body-prepend',
            children: `if(location.pathname==='/'&&!location.hash&&scrollY===0){const d=document.createElement('div'),i=new Image(),a=${JSON.stringify(portrait)};for(const k in a)i.setAttribute(k,a[k]);d.id='early-portrait';d.append(i);document.body.append(d)}`,
          },
        ];
      },
    },
  };
}
