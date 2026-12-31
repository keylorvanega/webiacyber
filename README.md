# WebIA Cyber

Sitio en español para un laboratorio de inteligencia artificial. La portada, Soluciones, Sobre nosotros, Contacto y Blog son páginas HTML independientes. Cada uno de los doce artículos tiene una dirección propia. El sitio incluye un servidor de Node.js para recibir las consultas.

## Ejecutar el proyecto

Use Node.js 24 LTS y npm. Desde la carpeta del proyecto ejecute lo siguiente.

```sh
npm ci
npm run dev
```

El servidor utiliza el puerto 3000 y regenera el sitio al cambiar las plantillas o los recursos. Para un arranque sin vigilancia de archivos, use `npm start`. Se pueden ajustar `HOST` y `PORT`. Las tipografías y las ilustraciones se sirven localmente.

## Verificar cambios

- `npm run build` genera los documentos y recursos en `dist/`.
- `npm test` arranca un servidor aislado con una base temporal, recorre los enlaces internos y verifica el registro de las consultas con y sin JavaScript.

## Recibir y consultar mensajes

El formulario envía los datos a `POST /api/contacto`. El servidor guarda cada consulta en SQLite y confirma la recepción después de escribirla. Para revisar los mensajes ejecute `npm run consultas` en una terminal privada del mismo servidor. El comando muestra datos personales. No hay notificaciones por correo configuradas.

Por defecto, la base está en `.data/consultas.sqlite`. Para publicar el sitio completo ejecute `npm start` detrás de HTTPS y configure `WEBIA_DATA` con la ruta de una carpeta privada y persistente fuera de `dist/`. Las copias de seguridad y el plazo de conservación se administran en el alojamiento. Un alojamiento de archivos estáticos por sí solo no ejecuta el formulario.

## Editar contenidos

- `src/articulos/` contiene las guías en español. Cada archivo empieza con el título y la categoría, seguidos de la descripción, la introducción y los apartados con encabezados de nivel dos.
- `src/services.js` contiene las descripciones de servicios y los ejemplos. `src/company.js` incluye la metodología y las preguntas frecuentes.
- `src/layout.js` comparte la navegación y el pie de página. `src/home.js` y `src/diagram.js` forman la portada. Las ilustraciones del blog se dibujan en `src/art.js`.
- `public/site.css` contiene los colores, márgenes y estilos adaptables. `public/site.js` controla el menú móvil, la búsqueda y el formulario.

Antes de publicar, revise los textos de marca, la política de privacidad y el procedimiento de respuesta a las consultas con la persona responsable de la empresa.
