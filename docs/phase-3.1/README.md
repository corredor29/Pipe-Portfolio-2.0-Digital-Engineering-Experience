# Phase 3.1 — Production Signature

Beyond Code — Final Signature está integrado en la Home real. [Desarrollo](http://127.0.0.1:5174/) · [Build público local](http://127.0.0.1:4173/).

La entrega incluye navbar compartida, navegación real entre páginas, menú editorial modal, hero separado por responsabilidades, movimiento local, transición y previews de Kodetto.Ai y AutoTallerManager. El CV y las rutas profesionales existentes permanecen funcionales. No se construyó la galería completa.

- [Arquitectura y componentes](architecture.md)
- [Migración, restauración y archivos](migration.md)
- [Dirección artística](art-direction.md)
- [Tres ciclos visuales](visual-review.md)
- [Matriz responsive y capturas](responsive.md)
- [Accesibilidad y movimiento](accessibility.md)
- [Rendimiento comparable](performance.md)
- [Pruebas y límites](validation.md)

Punto de restauración local: `e444758`, creado antes de editar el código, tras revisar el índice y excluir `.env.local`, dependencias, builds y `archive/`. Rama: `redesign/portfolio-v2`. No hubo push, merge ni despliegue. «Producción» se refiere a la aplicación y su build local.

Para reproducir: `npm run dev -- --port 5174`, o `npm run build` y `npm run preview -- --host 127.0.0.1 --port 4173 --strictPort`. El laboratorio conserva A.1/A.2/A.3/Final en desarrollo. Su ruta continúa excluida del bundle público.

Para fase 3.2: desarrollar la galería sobre estas composiciones, ampliar casos con evidencia autorizada y mantener el presupuesto de carga móvil. Sobre mí, Trayectoria, Habilidades, Recomendaciones y Contacto conservan su diseño pendiente y sus rutas; no se sustituyeron por contenido inventado.
