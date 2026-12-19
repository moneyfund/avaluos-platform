# Web pública de AVALNIC

Las rutas de presentación se definen en `src/public/site.js`. Los accesos de clientes, organizaciones y administración se cargan aparte. La portada con el parámetro `tenant` conserva la entrada a la organización.

## Recursos gráficos

El isotipo y el nombre proceden del logotipo de AVALNIC que ya está en el proyecto. Las capturas `panel-*.webp` muestran los formularios de la aplicación en blanco. Para actualizarlas, usar una sesión de prueba sin datos de clientes, fotos privadas ni direcciones.

Las fotografías son ilustrativas. No identifican trabajos realizados, propiedades de clientes ni oficinas de AVALNIC. Se sirven como copias locales optimizadas desde `public/images`. Las versiones con sufijo `-820` corresponden a la misma toma en menor resolución.

| Archivo base | Fuente en Unsplash |
| --- | --- |
| viviendas | [Exterior de vivienda](https://images.unsplash.com/photo-1600585154340-be6161a56a0c) |
| fachada | [Fachada](https://images.unsplash.com/photo-1600585154363-67eb9e2e2099) |
| jardin | [Jardín](https://images.unsplash.com/photo-1600607688969-a5bfcd646154) |
| interior | [Interior](https://images.unsplash.com/photo-1600607687920-4e2a09cf159d) |
| terrenos | [Terreno](https://images.unsplash.com/photo-1771939775110-a9876d394fb5) |
| empresas | [Edificios](https://images.unsplash.com/photo-1486406146926-c627a92ad1ab) |
| oficina | [Oficina](https://images.unsplash.com/photo-1497366754035-f200968a6e72) |
| planos | [Planos](https://images.unsplash.com/photo-1608303588026-884930af2559) |
| nicaragua | [Paisaje de Nicaragua, Alvison Lucas Hunter Arnuero](https://unsplash.com/photos/WUkx1T0rjNo) |
| leon | [León, Austin Curtis](https://unsplash.com/photos/kYXyvWGv9Z0) |

Al sustituir la imagen de portada, actualizar las coordenadas de los aleros en `MeasureLight.jsx` y conservar la misma proporción y encuadre en los dos archivos de la imagen. La animación respeta la preferencia de movimiento reducido.

## Verificación

Ejecutar `npm run test:core`, `npm run build` y `npm run preview`. Comprobar la portada en móvil y escritorio, el cambio de tipo de propiedad, la selección del motivo en contacto y las capturas ampliables. El formulario prepara un mensaje que el visitante puede revisar en WhatsApp. Para verificarlo sin enviar mensajes, interceptar `window.open` en una prueba del navegador.
