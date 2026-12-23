# Arquitectura resultante

La página compone responsabilidades; no contiene el código completo del laboratorio. Producción no importa ningún archivo de `pages/design-lab`.

```mermaid
flowchart TD
  App[App / Router / Providers] --> Layout[MainLayout]
  Layout --> Nav[shared/navigation / Navbar]
  Layout --> Page[pages/HomePage / SEO]
  Page --> Home[features/home / HomeSignature]
  Home --> Hero[Hero / Introduction / Typography / Portrait / Actions]
  Home --> Bridge[HeroTransition]
  Home --> Preview[SelectedWorkPreview / FlagshipProject / ProjectSample]
  Hero -. puntero fino .-> Motion[LocalScrollMotion / chunk diferido]
  Bridge -. puntero fino .-> Motion
  Nav --> Brand[shared/branding]
  Home --> Media[shared/lib / signature-media]
  Lab[Design Lab preservado] --> Brand
  Lab --> Media
  Lab --> Preview
```

## APIs y responsabilidades

| Área                                    | Responsabilidad                                                                                          |
| --------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `features/home/components/Hero/`        | Composición y datos profesionales; tipografía semántica, retrato responsive, acciones inmediatas         |
| `HeroTransition/`                       | Dos capas cromáticas dentro del flujo, con copia visual inaccesible a lectores                           |
| `SelectedWorkPreview/`                  | Dos productos reales, selector de captura y enlaces a fichas existentes                                  |
| `home/animations/LocalScrollMotion.tsx` | Motion y progreso relativos al elemento observado, sin alturas globales                                  |
| `home/data/signature.types.ts`          | Contrato estructural de copy para compartir previews sin depender del laboratorio                        |
| `home/index.tsx`                        | API pública de la experiencia y presentación previa                                                      |
| `home/preview.ts`                       | API pública de previews para el laboratorio; evita cargar la experiencia completa como efecto secundario |
| `shared/components/branding/`           | PipeLogo, PipeMark y PipeArrow                                                                           |
| `shared/components/navigation/`         | Navbar, DesktopNavigation, MobileNavigation, NavigationLink y LanguageSwitcher                           |
| `shared/hooks/useMediaQuery.ts`         | Suscripción al media query con limpieza y snapshot estable                                               |
| `shared/lib/signature-media.ts`         | URLs y srcsets de recursos compartidos                                                                   |
| `shared/lib/preload-signature.ts`       | Descubrimiento anticipado del retrato exclusivamente en la URL de Home                                   |
| `i18n/locales/{es,en}/signature.json`   | Copy de producción; se filtran los textos de controles del laboratorio                                   |

`MainLayout` conserva skip link, restauración de scroll, gestión de foco, outlet y footer. Las otras páginas siguen usando `Page` y su transición existente. `HomePage` compone SEO, HomeSignature, la introducción profesional previa y accesos a Sobre mí/CV; no usa el H1 provisional de `Page` ni su animación envolvente.

## Estilos y dependencias

La paleta definitiva vive en `styles/tokens.css`. `signature-foundation.css` adapta esos tokens a las primitivas editoriales; `signature.css` contiene la composición extraída; `production-home.css` adapta movimiento y carga de máscaras; `navigation.css` define la navegación compartida. El archivo CSS del laboratorio importa la composición desde `styles`, no al revés.

El selector raíz de producción tiene prioridad propia para resistir el orden de carga de los estilos del laboratorio. Los resets descendientes mantienen baja especificidad para no anular espaciados de títulos y captions.

AppProviders mantiene i18next y deja de importar MotionConfig. Los componentes existentes ya consultan `useReducedMotion`; el movimiento de Home está en un chunk lazy que solo se monta con puntero fino, preferencia de movimiento habilitada y control «Reducir movimiento» apagado. No se retiró Motion de las dependencias ni se desactivó la accesibilidad de las páginas anteriores.

Shared no importa features, pages, layouts ni app. La feature Home no importa internals de otras features. Las reglas ESLint de dirección de dependencias permanecen activas. No se añadieron stores globales, bibliotecas de animación ni abstracciones vacías.
