# Registro de pruebas · ANONIMIZA 0.3.1 beta

## Edición definitiva (29/11/2026)
Archivo vigente: ANONIMIZA.html, SHA-256 `2afb78d91c6c792f605ffaeb1006f8bd37d767caa7cee94c07b74bb4b947751e`. 297 comprobaciones de regresión y 115 de secuencia entre documentos, 0 fallos; ancho de 375 px sin desbordamiento; la fuente incluida reproduce el mismo SHA-256. Construida desde la fuente con la licencia y el DOI incorporados. Los valores SHA-256 que figuran más abajo corresponden a versiones preparatorias anteriores.

Fecha: 29/11/2026. Ejecutadas por Claude con Playwright 1.63.0 y Google Chrome for Testing 153.0.8010.12 en Linux, con el archivo local y el contexto sin conexión. Solo datos sintéticos.
Archivo probado: ANONIMIZA.html, SHA-256 bab79d4a3fe9410d0db9d7966f0c63c3ebbba8396dfb719b76b0fc606fea8528
Referencia: ANONIMIZA 0.3.0 beta reconstruida byte a byte (SHA-256 0dd38c78b392…).

## Regresión y exportaciones: 297 comprobaciones, 0 fallos
- 16 documentos: DOCX, ODT, PDF y TXT con nombre de archivo que contiene nombre, DNI, correo y expediente; además, PDF escaneado, cifrado, dañado, de 401 páginas, fuentes variadas, texto y HTML.
- Vista, avisos, lista, contadores y contenido de DOCX, ODT, HTML, CSV y PDF iguales a la 0.3.0 (salvo nombres y títulos).
- Nombres neutros en todas las descargas; ningún dato sintético en nombres internos, contenido ni metadatos de los documentos generados a partir de los archivos con datos en el nombre. La tabla CSV conserva los datos reales, como debe.
- Descargas repetidas: mismo nombre y contenido correspondiente al documento cargado.
- Corrección manual, categorías, desmarcar, recuperar datos, pegado sin ejecución de contenido externo, sin datos en almacenamiento local, limpiar, ancho de 375 px, sin red y sin errores.

## Secuencia entre documentos: 115 comprobaciones, 0 fallos
Documento A (DOCX y PDF), anonimizar, añadir a mano, recuperar datos, descargar la tabla; con y sin «Limpiar»; documento B por TXT, PDF, DOCX, pegado y arrastre. No quedó contenido de A visible ni reutilizado y la tabla descargada se mantuvo. Pegar dentro del cuadro de recuperación o revisar la lista no borra los cuadros.

## Hallazgos previos corregidos
Nombres de salida derivados del original; texto real persistente tras «Limpiar» o al cambiar de documento; desbordamiento en móvil con nombres largos.

## No probado
Firefox, Safari, móviles reales, navegadores antiguos, lectores de pantalla, documentos reales, tasa de aciertos de la detección, diálogo real de «Guardar como PDF» de un navegador de escritorio, PDF malicioso.
