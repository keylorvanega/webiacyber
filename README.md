# WebIA Cyber

Sitio web tradicional en HTML, CSS y JavaScript. Las páginas están escritas completas en archivos HTML y se editan directamente. No hay plantillas ni paso de compilación.

## Estructura

```text
public/                         Carpeta pública del sitio
├── index.html                  Inicio
├── soluciones/index.html       Soluciones
├── sobre-nosotros/index.html   Sobre nosotros
├── contacto/index.html         Formulario de contacto
├── blog/index.html             Buscador y listado de artículos
├── blog/<articulo>/index.html  Los 12 artículos completos
├── privacidad/index.html       Política de privacidad
├── gracias/index.html          Confirmación del formulario
├── 404/index.html              Página de error
├── css/site.css                Diseño y estilos para móvil
├── js/site.js                  Menú, filtros, búsqueda y formulario
├── img/                        Ilustraciones SVG y marca
└── fonts/                      Fuentes locales y licencias
server.js                       Servidor de archivos y recepción del formulario
inbox.js                        Validación y almacenamiento en SQLite
consultas.js                    Consulta de mensajes desde una terminal privada
test/site.test.js               Pruebas de navegación y contacto
```

Los directorios con `index.html` conservan las direcciones existentes, como `/soluciones/` y `/blog/primer-proyecto-ia/`.

## Ejecutar

Use Node.js 24 LTS. El proyecto no tiene dependencias npm externas. Desde la carpeta del repositorio, ejecute lo siguiente.

```sh
npm start
```

El servidor utiliza el puerto 3000 y sirve únicamente la carpeta `public/`. Puede ajustar `HOST` y `PORT`. Los cambios en HTML, CSS y JavaScript se ven al actualizar el navegador, sin generar archivos ni reiniciar el servidor. `npm run dev` también reinicia el servidor al modificar su código o el del formulario.

Para revisar solo las páginas en un servidor estático puede servir la carpeta `public/`, por ejemplo con `python -m http.server 3000 --directory public`. En ese modo el envío del formulario requiere conectar un servidor que atienda `/api/contacto`. Abrir un HTML con doble clic no resuelve las rutas que empiezan con `/`, por lo que se recomienda un servidor local.

## Editar

Abra el HTML de la página que desea cambiar. Los textos y encabezados de cada artículo se encuentran en `public/blog/<articulo>/index.html`. Mantenga sincronizadas sus tarjetas en `public/blog/index.html` y, cuando corresponda, en la portada.

La cabecera y el pie se encuentran escritos en cada página. Para un cambio compartido, actualice todas las páginas mediante buscar y reemplazar en el editor. Conserve los enlaces y los identificadores que usan el buscador y el formulario.

Las ilustraciones, fuentes y estilos se sirven localmente. Las licencias de las fuentes están en `public/fonts/`.

## Consultas y alojamiento

El formulario envía sus datos a `POST /api/contacto`. El servidor valida la información, la guarda en SQLite y después confirma la recepción. Para revisar los mensajes ejecute `npm run consultas` en una terminal privada del servidor. No hay notificaciones por correo configuradas.

La base se guarda en `.data/consultas.sqlite`. Para publicar con el formulario, ejecute `npm start` detrás de HTTPS y configure `WEBIA_DATA` con una carpeta privada y persistente. Mantenga copias de seguridad y un procedimiento de respuesta y eliminación de datos. La carpeta `.data/` debe permanecer fuera de `public/` y de GitHub.

Un alojamiento estático puede servir todo el contenido de `public/`. Para recibir consultas en él necesitará un servicio o backend compatible. Revise la política de privacidad y los textos de marca antes de publicar.

## Pruebas

`npm test` inicia un servidor con una base temporal, recorre los enlaces internos y verifica las validaciones y el guardado del formulario con y sin JavaScript.
