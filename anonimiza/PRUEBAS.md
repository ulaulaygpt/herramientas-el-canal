# Registro de pruebas · ANONIMIZA 0.3.2 beta

Fecha: 29/11/2026. Ejecutadas por Claude (automatizadas) con Playwright 1.63.0 en Linux: Google Chrome 153.0.8010.12, y los motores Firefox 155.0 y WebKit 26.6 de Playwright.
Archivo probado: ANONIMIZA.html, SHA-256 `e44d1801bc0c90a39cc732c348dcb764b8f5b1d532530ebaa30019ff46f22799`.

## Realizadas
- Contenido del PDF (impresión en Chrome): 122 comprobaciones, 0 fallos. Todo el texto del resultado aparece, incluido un documento de 10 páginas, sin la interfaz ni lo escrito en los cuadros de revisión. La misma prueba falla con la construcción anterior.
- Vista de impresión en los motores de Chrome, Firefox y WebKit: el resultado se muestra.
- Regresión: 297 comprobaciones frente a la 0.3.0 publicada; 285 coinciden y las 12 diferencias son la salida PDF, que en la 0.3.0 salía en blanco. 115 de secuencia entre documentos, 0 fallos.
- 375 px con nombre de archivo largo, sin desbordamiento.
- Descarga autónoma, en los tres motores: tres generaciones sucesivas desde archivo local, descarga repetida y descarga servida por HTTP, siempre con el mismo SHA-256 que el archivo publicado.
- Con datos de usuario cargados, la copia sigue siendo idéntica y no los contiene.
- Sin `DecompressionStream` (retirado en la prueba): aparece el aviso y no se descarga nada.
- Sin peticiones de red propias ni errores al usar la descarga y el panel; sin infracciones de política de seguridad registradas. Chrome y Firefox en modo sin conexión; WebKit sin ese modo (no abre archivos locales en él), vigilando las peticiones.
- Identidad, DOI, ORCID, licencia, procedencia y PTC visibles sin conexión; seis enlaces externos con la dirección esperada (no se comprobó que el DOI resuelva: está reservado).
- Anchos de 320, 375 y 1280 px; móvil emulado en Chrome (perfil Pixel 7, con toque); el pie no se imprime.
- La carpeta `fuente/` reconstruye el mismo SHA-256 (misma máquina y misma biblioteca zlib).
- Carga de 12 documentos sintéticos en Chrome, Firefox y WebKit: mismo mensaje en los tres motores y sin errores de la aplicación.

## Pendientes
- Dispositivos móviles reales (Android e iOS) y navegadores de escritorio reales distintos de Chrome en Linux; Windows y macOS.
- Descarga y apertura desde las carpetas del sistema en un equipo real.
- Lectores de pantalla.
- Documentos reales del usuario.
- Salida PDF con una impresora PDF distinta de la de Chrome.
- Revisión humana: la que declare el titular consta en el PTC, fuera del paquete.
- No hay auditoría externa ni validación jurídica.

## Historial de ediciones anteriores
Lo que sigue corresponde a ediciones anteriores; sus huellas no son las de esta.

### Registro de pruebas · ANONIMIZA 0.3.1 beta

### Edición definitiva (29/11/2026)
Archivo vigente: ANONIMIZA.html, SHA-256 `2afb78d91c6c792f605ffaeb1006f8bd37d767caa7cee94c07b74bb4b947751e`. 297 comprobaciones de regresión y 115 de secuencia entre documentos, 0 fallos; ancho de 375 px sin desbordamiento; la fuente incluida reproduce el mismo SHA-256. Construida desde la fuente con la licencia y el DOI incorporados. Los valores SHA-256 que figuran más abajo corresponden a versiones preparatorias anteriores.

Fecha: 29/11/2026. Ejecutadas por Claude con Playwright 1.63.0 y Google Chrome for Testing 153.0.8010.12 en Linux, con el archivo local y el contexto sin conexión. Solo datos sintéticos.
Archivo probado: ANONIMIZA.html, SHA-256 bab79d4a3fe9410d0db9d7966f0c63c3ebbba8396dfb719b76b0fc606fea8528
Referencia: ANONIMIZA 0.3.0 beta reconstruida byte a byte (SHA-256 0dd38c78b392…).

### Regresión y exportaciones: 297 comprobaciones, 0 fallos
- 16 documentos: DOCX, ODT, PDF y TXT con nombre de archivo que contiene nombre, DNI, correo y expediente; además, PDF escaneado, cifrado, dañado, de 401 páginas, fuentes variadas, texto y HTML.
- Vista, avisos, lista, contadores y contenido de DOCX, ODT, HTML, CSV y PDF iguales a la 0.3.0 (salvo nombres y títulos).
- Nombres neutros en todas las descargas; ningún dato sintético en nombres internos, contenido ni metadatos de los documentos generados a partir de los archivos con datos en el nombre. La tabla CSV conserva los datos reales, como debe.
- Descargas repetidas: mismo nombre y contenido correspondiente al documento cargado.
- Corrección manual, categorías, desmarcar, recuperar datos, pegado sin ejecución de contenido externo, sin datos en almacenamiento local, limpiar, ancho de 375 px, sin red y sin errores.

### Secuencia entre documentos: 115 comprobaciones, 0 fallos
Documento A (DOCX y PDF), anonimizar, añadir a mano, recuperar datos, descargar la tabla; con y sin «Limpiar»; documento B por TXT, PDF, DOCX, pegado y arrastre. No quedó contenido de A visible ni reutilizado y la tabla descargada se mantuvo. Pegar dentro del cuadro de recuperación o revisar la lista no borra los cuadros.

### Hallazgos previos corregidos
Nombres de salida derivados del original; texto real persistente tras «Limpiar» o al cambiar de documento; desbordamiento en móvil con nombres largos.

### No probado
Firefox, Safari, móviles reales, navegadores antiguos, lectores de pantalla, documentos reales, tasa de aciertos de la detección, diálogo real de «Guardar como PDF» de un navegador de escritorio, PDF malicioso.
