# Pipe Portfolio 2.0

React, TypeScript estricto, Vite, Tailwind 4 y arquitectura por features. La fase 3.1 integra Beyond Code — Final Signature en la Home real y su navegación compartida. Las demás páginas profesionales permanecen funcionales con su diseño previo.

Informe actual: [Production Signature — fase 3.1](docs/phase-3.1/README.md). El Design Lab conserva las exploraciones anteriores exclusivamente en desarrollo. No se ha desplegado esta implementación.

## Desarrollo

Recomendado Node 24.15+ LTS (>=24.15). Las versiones exactas están en package-lock.json.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

En PowerShell: `Copy-Item .env.example .env.local`. Configurar `VITE_SITE_URL` y, para envíos, `VITE_WEB3FORMS_ACCESS_KEY`. Son valores públicos en el navegador; no incluir secretos de servidor. En esta copia local se conservó la clave pública del sitio anterior en un archivo ignorado; no sobrescribirla si ya existe. El proveedor de contacto es externo; no se necesita backend propio.

## Comandos

| Comando                       | Responsabilidad                         |
| ----------------------------- | --------------------------------------- |
| npm run dev                   | Vite local                              |
| npm run build                 | TypeScript, bundle y sitemap/robots     |
| npm run preview               | Servir dist                             |
| npm run lint / lint:fix       | Reglas y corrección                     |
| npm run format / format:check | Prettier                                |
| npm run typecheck             | TypeScript sin emitir                   |
| npm test                      | Vitest y React Testing Library          |
| npm run test:coverage         | Cobertura V8 y reporte HTML             |
| npm run test:e2e              | Playwright Chromium                     |
| npm run check                 | Formato, lint, cobertura, tipos y build |

Para E2E: `npx playwright install chromium`. Las pruebas compilan y arrancan preview de producción; screenshots y trazas están en test-results, reporte en playwright-report. No envían mensajes reales. CI usa Node 24 y ejecuta check y E2E. No se añadió publicación automática.

## Documentación

- [Auditoría y protección del original](docs/audit.md)
- [Arquitectura y decisiones](docs/architecture.md)
- [Tokens y componentes](docs/design-system.md)
- [Siguiente fase](docs/roadmap.md)
- [Informe final y verificaciones](docs/phase-1-report.md)
- [Árbol real de archivos](docs/file-tree.md)

El código anterior remoto y local está en archive, excluido de compilación, lint y formato. Se conservan fotografías, traducciones, recomendaciones, proyectos y CV. No se modifica main ni se despliega como parte de esta fase.

## Laboratorio creativo / fase 2.1

Ejecutar `npm run dev` y abrir `/design-lab`. Cambiar entre A, B y C desde la barra superior o mediante `?concept=a`, `?concept=b` y `?concept=c`. La ruta solo existe en desarrollo; no se incorpora al build de producción ni al sitemap.

`npm run test:design-lab` ejecuta las pruebas de Chromium y regenera las doce capturas de viewport más doce de página completa en `docs/design-lab/screenshots`. El servidor de pruebas usa el puerto 5174. Las fuentes son locales y no se instalaron dependencias nuevas.

[Comparación y decisiones de arte](docs/design-lab/README.md) · [Galería de capturas](docs/design-lab/screenshots.md) · [Resultados reales](docs/design-lab/validation.md). Ninguna propuesta ha sido seleccionada como diseño definitivo.

## Beyond Code / dirección de arte 2.2

Felipe seleccionó Beyond Code como dirección base. El laboratorio abre ahora tres evoluciones emparentadas:

- `/design-lab?concept=a1`: Editorial Signature.
- `/design-lab?concept=a2`: Cinematic Editorial.
- `/design-lab?concept=a3`: Experimental Signature.

La ruta sin parámetros abre A.1. Las propuestas anteriores permanecen como archivo con `?concept=a`, `b` y `c`. No hay una variante definitiva en producción.

[Comparación, decisiones y alcance](docs/beyond-code-2.2/README.md) · [78 capturas reales](docs/beyond-code-2.2/screenshots.md) · [Validación](docs/beyond-code-2.2/validation.md).

`npm run test:design-lab` incluye las pruebas nuevas y las de 2.1. Para ejecutar solo las nuevas: `npm run test:design-lab -- beyond-code.spec.ts`. Se usa Motion existente; no se añadieron dependencias.
