# FUERA DE JUEGO — Proyecto final de Interfaz Gráfica

Sitio estático responsive creado con HTML5, CSS3 y JavaScript. No requiere base de datos ni dependencias de instalación.

## Abrir localmente
1. Descomprimir la carpeta.
2. Abrir `index.html` en un navegador. Para una prueba más fiel, usar la extensión Live Server de VS Code.

## Publicar gratis en Vercel
1. Crear una cuenta en https://vercel.com/.
2. Crear un repositorio en GitHub y subir el contenido de esta carpeta (los archivos `index.html`, `css/`, `js/` y `assets/` deben quedar en la raíz del repositorio).
3. En Vercel, elegir **Add New → Project** y conectar el repositorio.
4. Framework Preset: **Other**. Build Command: dejar vacío. Output Directory: `.` (o dejar el valor predeterminado si Vercel detecta el sitio estático).
5. Pulsar **Deploy**. Vercel asignará una dirección `*.vercel.app`.
6. Probar el enlace en celular y computadora.

## Antes de publicar: datos que debe confirmar el equipo
- Reemplazar `50500000000` en `js/script.js` por el número oficial de WhatsApp, con código de país y solo dígitos.
- Sustituir los enlaces de Instagram y Facebook en `index.html` por perfiles oficiales.
- Confirmar dirección, sucursales, horarios y métodos de entrega antes de agregarlos.
- Confirmar qué categorías y productos vende realmente el negocio. MLB, NBA y F1 están planteadas como categorías de la propuesta, no como inventario verificado.
- Reemplazar las ilustraciones CSS de productos por fotografías propias o autorizadas, si el negocio las facilita.
- Confirmar que el negocio autoriza el uso del nombre, logotipo y material visual.

## Funcionalidades
- Navegación responsive con menú móvil.
- Filtros por Fútbol, MLB, NBA y Fórmula 1.
- Búsqueda de productos por nombre.
- Botones de consulta por WhatsApp con mensaje prellenado.
- Metadatos SEO, Open Graph, títulos jerárquicos y etiquetas accesibles.

## Nota académica
Vercel permite desplegar el sitio públicamente sin contratar el plan de alojamiento indicado en la guía. Sin embargo, no equivale a HostSo/cPanel y la rúbrica del examen menciona específicamente HostSo. El equipo debe presentar Vercel como la alternativa gratuita utilizada, sin afirmar que se contrató HostSo.
