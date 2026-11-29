# Registro de pruebas · SENDA 0.6.0 beta

## Edición definitiva (29/11/2026)
Archivo vigente: SENDA.html, SHA-256 `260259fbb293d785c11cf87bc8078b41a756e9ea1bcb0869073e88bf76292a63`. 64 comprobaciones, 0 fallos (carpeta simulada, sin red). Construida desde la fuente con la licencia y el DOI incorporados. Los valores SHA-256 que figuran más abajo corresponden a versiones preparatorias anteriores.

Fecha: 29/11/2026. Ejecutadas por Claude con Playwright 1.63.0 y Google Chrome for Testing 153.0.8010.12 en Linux, abriendo el archivo local sin conexión.
Archivo probado: SENDA.html, SHA-256 5d05e727020b3cf4fcf139040a8c2e573b8fba13dfb2fd62f8af8ce8c1981e06
Referencia: SENDA 0.5 beta pública.

Resultado final: **64 comprobaciones superadas, 0 fallos.**

## Cubierto
- Arranque: 6 módulos, 16 recursos válidos, versión visible, ausencia de las referencias retiradas, sin errores de la aplicación ni peticiones de red propias.
- Búsqueda, «Ver más», enlace al catálogo, ancho de 375 px (también con un nombre de recurso largo).
- Carpeta (simulada en memoria): conectar, crear listado, alta, edición, orden, borrado, módulos, copias de seguridad, exportar e importar JSON, importar enlaces desde HTML, recuperar iniciales, cambios externos, carpeta equivocada.
- Seguridad básica: nombres con HTML mostrados como texto; enlaces `javascript:` rechazados.
- Compatibilidad: un listado de usuario creado a partir de la 0.5 se carga sin modificarse; la misma secuencia de edición produce el mismo resultado en 0.5 y 0.6.0; `recursos.js` válido e inválido.

## Enlaces iniciales
Los 16 se abrieron en Chrome el 29/11/2026 (los dos PDF y la página de Facilita, mediante petición de cabeceras desde aepd.es, respuesta 200). Todos en dominios esperados. Redirecciones internas: dehu.redsara.es a /es/public; sede.seg-social.gob.es a su portal de inicio; valide.redsara.es a /valide/. La página https://elcanal.es/herramientas/ responde, pero aún muestra el catálogo anterior hasta que se publique el nuevo.

## Incidencias de la prueba
Sin archivo `recursos.js` junto a la página, el navegador registra «archivo no encontrado». Es el comportamiento previsto y ya existía en la 0.5; la serie lo excluye expresamente.

## No probado
Selector de carpetas real, Windows, unidades de red, permisos del sistema, Firefox, Safari, móviles reales, lectores de pantalla.
