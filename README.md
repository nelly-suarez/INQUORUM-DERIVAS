# INQUORUM 2027 · DERIVAS

Sitio estático en HTML, CSS y JavaScript. Incluye homepage y cuatro páginas interiores. No necesita Node, npm, compilación ni servidor de aplicaciones.

## Publicarlo en GitHub Pages

1. Descomprime el ZIP.
2. Crea un repositorio en GitHub. Para usar GitHub Pages con GitHub Free, el repositorio debe ser público.
3. Sube **el contenido** del ZIP, no el ZIP ni una carpeta contenedora. `index.html`, `styles.css` y `assets/` deben quedar en la raíz del repositorio.
4. Abre **Settings → Pages → Build and deployment**.
5. En **Source**, selecciona **Deploy from a branch**.
6. Selecciona la rama **main**, la carpeta **/(root)** y pulsa **Save**.
7. GitHub mostrará la dirección del sitio cuando termine la publicación. Normalmente tendrá el formato `https://TU-USUARIO.github.io/TU-REPOSITORIO/`.

Guía oficial: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Verlo antes de subirlo

Abre `index.html` con tu navegador. Las páginas y las imágenes funcionan localmente. La fuente Geologica se solicita a Google Fonts y requiere conexión; si no está disponible, se utiliza Arial/Helvetica. No hay enlaces temporales de Figma.

## Archivos

- `index.html`: homepage basada en el frame de Figma de 1280 × 3830.
- `educacion.html`, `cine.html`, `comunicacion.html`, `humanidades.html`: páginas de los encuentros.
- `styles.css`: diseño y adaptación a celular.
- `script.js`: pestañas de los dos días de Comunicación e impresión del programa.
- `assets/`: logotipos vectoriales y recursos gráficos exportados del diseño original. Las fotos conservan el encuadre de las tarjetas de Figma.
- `contenido-referencia.json`: copia de consulta del contenido. La página **no** se genera desde este JSON en el navegador; edita los HTML para cambiar el contenido publicado.
- `FUENTES-Y-CONTENIDO.md`: procedencia de textos e información pendiente.
- `.nojekyll`: archivo vacío para servir el sitio estático sin Jekyll.

## Cambios frecuentes

**Fechas, textos y correos:** edita el HTML correspondiente. Los textos de las tarjetas también aparecen en `index.html`.

**Registro:** los botones «Consultar registro» abren un correo a la coordinación del área. No recopilan datos ni confirman inscripciones. Cuando tengas el formulario de 2027, reemplaza el `href="mailto:..."` de ese botón por su URL y ajusta el texto explicativo debajo.

**Programas:** reemplaza las filas de la tabla de cada página con la agenda confirmada. Después elimina o actualiza las notas de propuesta. El programa actual es un ejemplo, no información oficial de 2027.

**Fuente:** se emplea Geologica, pesos 100–900. Si quieres alojarla localmente, descarga la familia desde su fuente oficial y conserva su licencia SIL OFL; agrega un `@font-face` y reemplaza los enlaces a Google Fonts.

**Proporciones:** la homepage conserva la composición de escritorio y se reorganiza en una columna en pantallas de 760 px o menos. Los tamaños y posición de los elementos decorativos siguen el diseño original.

## Alcance y contenido

Las cuatro áreas pertenecen a la Facultad de Educación y Humanidades. Las fechas de 2027 y los números de edición se conservaron como aparecen en el Figma, aunque las fuentes públicas consultadas corresponden a 2026. El diseño dice «Durante ocho días» y muestra actividades del 21 al 25 de abril: confirma el periodo completo con la organización antes de una publicación institucional.

No se reutilizaron formularios de registro ni tarifas de hotel de 2026. No se inventaron biografías ni nombres de ponentes. Las fotografías se presentan como ilustrativas.

Los recursos visuales pertenecen a sus respectivos titulares y se incorporaron para reproducir el diseño que proporcionaste.

## Animaciones e interacción

Esta versión incluye entradas suaves al desplazarse, zoom en tarjetas y fotografías al pasar el cursor, movimiento lento en los fondos, destellos en botones, transiciones entre días del programa, barra de avance de lectura y botón para volver arriba.

- `motion.css`: estilos y velocidades de animación.
- `motion.js`: entradas al hacer scroll y controles de movimiento.
- El botón «Pausar animaciones» recuerda la preferencia en este navegador.
- Si el sistema tiene activada la opción de reducir movimiento, las animaciones se desactivan automáticamente.
- Los fondos fuera de pantalla dejan de animarse. Sin JavaScript, el contenido sigue visible y los enlaces funcionan.
- El zoom al pasar el cursor se aplica en dispositivos con ratón. En celular se mantienen las entradas al desplazarse.

Para probar esta versión, abre `index.html` de la carpeta nueva. Si sustituyes archivos de una versión anterior, recarga con Ctrl + F5. Para GitHub Pages, sube todos los archivos, incluidos `motion.css` y `motion.js`.
