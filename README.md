# Francis Espejo

Página estática en español. Sin instalación, compilación, cookies ni recursos de terceros. Abre dist/index.html para verla en local.

## Publicación

Sube el contenido de dist a la raíz del alojamiento de francisespejo.com. Activa HTTPS y redirige HTTP y www al dominio principal. Conserva los registros DNS del blog y del correo. Comprueba los enlaces y la vista previa social desde el dominio definitivo.

Si utilizas Caddy, apunta los registros de francisespejo.com y www al servidor, copia dist en /srv/francis/dist y usa el Caddyfile incluido. Deja accesibles los puertos 80 y 443 para HTTPS automático. Si no gestionas www, elimina ese bloque.

Tras publicar, verifica la propiedad en Google Search Console y Bing Webmaster Tools, envía https://francisespejo.com/sitemap.xml y comprueba la indexación de la portada. Ejecuta Lighthouse en móvil y escritorio sobre HTTPS.

## Mantenimiento

- dist/index.html contiene la presentación, enlaces, iconos SVG y datos estructurados. Actualiza también sameAs al cambiar perfiles.
- dist/style.css controla colores y diseño. dist/motion.js dibuja el fondo.
- dist/assets contiene el retrato cuadrado, la imagen social de 1200 × 630 y el favicon.
- Para trabajar el posicionamiento en consultoría, publica casos prácticos propios en el blog y enlázalos desde la portada. Describe servicios solo cuando estén disponibles.

