# Cambios

## 0.3.2 beta (29/11/2026)
Corrección de la exportación a PDF
- El PDF salía en blanco: la regla de impresión ocultaba el bloque que contiene el resultado. Detectado por el titular; ocurría al menos desde la 0.3.0 beta publicada. Ahora se imprime el documento anonimizado completo.
- En el PDF, los marcadores ya no dejan huecos antes de la puntuación.
- No cambia la generación de Word, ODT ni HTML, ni la detección de datos.
- Las pruebas anteriores solo comprobaban que el PDF no contuviera datos personales y no detectaron la página en blanco. Se añade una prueba que exige que aparezca el contenido.

Edición autónoma e identidad
- Botón «Descargar esta aplicación (HTML)»: genera sin conexión una copia idéntica al archivo publicado.
- Panel «Acerca de» ampliado: versión, autoría, ORCID, El Canal, DOI, publicación en Zenodo, licencia, procedencia, PTC y documentación.
- Número de versión actualizado. Aparte de la corrección del PDF, sin cambios en el procesamiento ni en los documentos que genera la aplicación.

## 0.3.1 beta (29/11/2026)
Licencia
- Esta edición se prepara para distribuirse con la EUPL 1.2: aviso en la cabecera y el pie de la aplicación, en el código fuente y en la documentación. Sin cambios de funcionamiento.

Correcciones funcionales de privacidad
- Los archivos descargados ya no toman el nombre del original. Ahora son `documento_anonimizado.*` y `documento_CLAVE.csv`. También son neutros el título del HTML y el título usado al imprimir en PDF. Antes, un dato personal en el nombre del archivo pasaba a las salidas.
- «Limpiar» y la carga o el pegado de un documento nuevo vacían los dos cuadros de recuperación de datos reales, el cuadro de añadido manual, las correcciones manuales y la lista interna del documento anterior. Antes, el texto recuperado seguía en pantalla. Las tablas ya descargadas no se tocan.
- Estas correcciones no mejoran la detección ni convierten el resultado en una anonimización irreversible.

Otros cambios técnicos
- PDF.js actualizado de 3.11.174 a 6.5.438 (la anterior es previa a la corrección de CVE-2024-4367).
- Código fuente reorganizado y construcción reproducible.

Presentación
- Los nombres de archivo largos se ajustan al ancho en pantallas estrechas.
- Se retira el selector de la familia anterior; quedan la identidad de El Canal y un enlace a https://elcanal.es/herramientas/.
- Menciones a componentes de terceros.

El módulo de detección (`anon_core.js`) no se ha modificado.

## 0.3.0 beta
Edición pública preparada el 23/11/2026 (SHA-256 de ANONIMIZA.html: 0dd38c78b3922c149e0ff63473d2830befa465e1459d9ed2019760299ed53402).
