# Registro de pruebas · SENDA 0.6.1 beta

Fecha: 29/11/2026. Ejecutadas por Claude (automatizadas) con Playwright 1.63.0 en Linux: Google Chrome 153.0.8010.12, y los motores Firefox 155.0 y WebKit 26.6 de Playwright.
Archivo probado: SENDA.html, SHA-256 `14c05b12cbcf1bd2e05457bd7259f984b8a77d063967dd6cb77bb0e568aa5630`.

## Realizadas
- Regresión: 64 comprobaciones frente a la 0.5 pública, con carpeta simulada y sin red, 0 fallos.
- Descarga autónoma, en los tres motores: tres generaciones sucesivas desde archivo local, descarga repetida y descarga servida por HTTP, siempre con el mismo SHA-256 que el archivo publicado.
- Con datos de usuario cargados, la copia sigue siendo idéntica y no los contiene.
- Sin `DecompressionStream` (retirado en la prueba): aparece el aviso y no se descarga nada.
- Sin peticiones de red propias ni errores al usar la descarga y el panel; sin infracciones de política de seguridad registradas. Chrome y Firefox en modo sin conexión; WebKit sin ese modo (no abre archivos locales en él), vigilando las peticiones.
- Identidad, DOI, ORCID, licencia, procedencia y PTC visibles sin conexión; seis enlaces externos con la dirección esperada (no se comprobó que el DOI resuelva: está reservado).
- Anchos de 320, 375 y 1280 px; móvil emulado en Chrome (perfil Pixel 7, con toque); el pie no se imprime.
- La carpeta `fuente/` reconstruye el mismo SHA-256 (misma máquina y misma biblioteca zlib).

## Pendientes
- Dispositivos móviles reales (Android e iOS) y navegadores de escritorio reales distintos de Chrome en Linux; Windows y macOS.
- Descarga y apertura desde las carpetas del sistema en un equipo real.
- Lectores de pantalla.
- Selector de carpetas real, unidades de red y permisos del sistema.
- Revisión humana de esta edición: no realizada al cerrar este paquete. Lo que el titular revise se declara en el PTC, fuera del paquete.
- No hay auditoría externa ni validación jurídica.

## Historial de ediciones anteriores
Lo que sigue corresponde a ediciones anteriores; sus huellas no son las de esta.

### Registro de pruebas · SENDA 0.6.0 beta

### Edición definitiva (29/11/2026)
Archivo vigente: SENDA.html, SHA-256 `260259fbb293d785c11cf87bc8078b41a756e9ea1bcb0869073e88bf76292a63`. 64 comprobaciones, 0 fallos (carpeta simulada, sin red). Construida desde la fuente con la licencia y el DOI incorporados. Los valores SHA-256 que figuran más abajo corresponden a versiones preparatorias anteriores.

Fecha: 29/11/2026. Ejecutadas por Claude con Playwright 1.63.0 y Google Chrome for Testing 153.0.8010.12 en Linux, abriendo el archivo local sin conexión.
Archivo probado: SENDA.html, SHA-256 5d05e727020b3cf4fcf139040a8c2e573b8fba13dfb2fd62f8af8ce8c1981e06
Referencia: SENDA 0.5 beta pública.

Resultado final: **64 comprobaciones superadas, 0 fallos.**

### Cubierto
- Arranque: 6 módulos, 16 recursos válidos, versión visible, ausencia de las referencias retiradas, sin errores de la aplicación ni peticiones de red propias.
- Búsqueda, «Ver más», enlace al catálogo, ancho de 375 px (también con un nombre de recurso largo).
- Carpeta (simulada en memoria): conectar, crear listado, alta, edición, orden, borrado, módulos, copias de seguridad, exportar e importar JSON, importar enlaces desde HTML, recuperar iniciales, cambios externos, carpeta equivocada.
- Seguridad básica: nombres con HTML mostrados como texto; enlaces `javascript:` rechazados.
- Compatibilidad: un listado de usuario creado a partir de la 0.5 se carga sin modificarse; la misma secuencia de edición produce el mismo resultado en 0.5 y 0.6.0; `recursos.js` válido e inválido.

### Enlaces iniciales
Los 16 se abrieron en Chrome el 29/11/2026 (los dos PDF y la página de Facilita, mediante petición de cabeceras desde aepd.es, respuesta 200). Todos en dominios esperados. Redirecciones internas: dehu.redsara.es a /es/public; sede.seg-social.gob.es a su portal de inicio; valide.redsara.es a /valide/. La página https://elcanal.es/herramientas/ responde, pero aún muestra el catálogo anterior hasta que se publique el nuevo.

### Incidencias de la prueba
Sin archivo `recursos.js` junto a la página, el navegador registra «archivo no encontrado». Es el comportamiento previsto y ya existía en la 0.5; la serie lo excluye expresamente.

### No probado
Selector de carpetas real, Windows, unidades de red, permisos del sistema, Firefox, Safari, móviles reales, lectores de pantalla.
