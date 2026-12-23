# Arquitectura

`pages/HomePage` importa las APIs públicas de `features/home` y `features/projects`. Entrega `SelectedWork` como `children` a `HomeSignature`; este conserva Hero y HeroTransition. Home no importa internals de projects ni projects importa home.

```mermaid
flowchart TD
  HP[pages/HomePage] --> HS[home / HomeSignature]
  HP --> SW[projects / SelectedWork]
  HS --> Hero[Hero y HeroTransition existentes]
  SW --> Five[Cinco showcases independientes]
  Five --> Meta[ProjectHeading y ProjectMetadata]
  Five --> Media[ProjectMedia]
  SW --> Provider[ProjectMediaProvider / dialog nativo]
  PP[pages/ProjectsPage] --> Dir[ProjectsDirectory]
  Dir --> Archive[ProjectArchive]
  Five --> Data[projects.data / selected-work.data]
  Dir --> Data
  Archive --> Data
```

`projects.data.ts` sigue siendo la fuente profesional canónica: 11 proyectos, slugs existentes, seis históricos, fechas y resultados sin inventar. `selected-work.data.ts` establece el orden editorial sin alterar el orden histórico del modelo. `exhibition-media.ts` contiene URLs, dimensiones y variantes; los archivos originales permanecen separados.

Showcases: `KodettoShowcase`, `AutoTallerShowcase`, `NexusOdontoShowcase`, `SmartInventoryShowcase`, `FlightManagerShowcase`. Comparten acciones, metadatos y ampliación; cada uno controla su distribución y narrativa. No existe una tarjeta universal con cinco skins.

El visor utiliza un único `dialog` por selección, foco explícito, Escape nativo y devolución de foco. Las capturas ampliadas solo montan al abrir. El selector de Kodetto utiliza el media query compartido; no se monta su vista desktop en móvil hasta solicitarla.

CSS de exposición acotado a `.selected-work`, `.project-directory`, `.projects-index-page` y sus componentes. Colores de producto locales; tokens globales intactos. No se añadieron dependencias. Las fichas individuales conservan su implementación; solo reciben los datos profesionales corregidos. El Design Lab mantiene los previews anteriores a través de `home/preview.ts`.
