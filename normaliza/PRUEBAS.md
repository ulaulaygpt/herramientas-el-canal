# Registro de pruebas · NORMALIZA 1.3.1

## Edición definitiva (29/11/2026)
Archivo vigente: NORMALIZA.html, SHA-256 `f4f5ee55c9cc3ebcd414d7136e8240136c6ea0e0ada7eb9c0f1ab9135e56515b`. 32 comprobaciones de comparación con la 1.3.0, 0 fallos; ancho de 375 px con nombre de archivo largo, sin desbordamiento; la fuente incluida reproduce el mismo SHA-256. Construida desde la fuente con la licencia y el DOI incorporados. Los valores SHA-256 que figuran más abajo corresponden a versiones preparatorias anteriores.

Fecha: 29/11/2026. Ejecutadas por Claude con Playwright 1.63.0 y Google Chrome for Testing 153.0.8010.12 en Linux, abriendo el archivo local con el contexto sin conexión.
Archivo probado: NORMALIZA.html, SHA-256 3ec49c4a45faa133f39eaefd5f171b9ec0b008df1848d4e2377ebea1f5f91cc7
Referencia: NORMALIZA 1.3.0 reconstruida (SHA-256 121585898f13…).

Resultado final: **32 comprobaciones superadas, 0 fallos.**

## Comparación con la 1.3.0 (documentos sintéticos, sin datos reales)
Vista previa, código, avisos, contadores y descargas ODT, DOCX, TXT y HTML (contenido interno, sin metadatos de fecha; la cadena de versión se iguala) resultaron iguales.

| Documento | Caso | Resultado en ambas |
|---|---|---|
| a.docx, a.odt | título, listas, tabla, cabecera y pie | cargado |
| a.pdf | PDF convertido desde DOCX | cargado |
| b.pdf | texto girado, pie y tabla por posiciones | cargado |
| c.pdf | solo imagen | rechazado con aviso |
| tipos.pdf | fuentes estándar e incrustadas, caracteres especiales | cargado |
| permisos.pdf | cifrado sin contraseña de apertura | cargado |
| clave.pdf | con contraseña | rechazado con aviso |
| roto.pdf | dañado | rechazado con aviso |
| largo.pdf | 401 páginas | rechazado por límite |
| t.txt, h.html | texto y HTML con script e imagen externa | cargado |

## Otras comprobaciones (1.3.1)
Pegado normalizado; pegado con imagen e iframe externos sin ejecución ni petición; copiar con formato y como texto; pestaña de código; limpiar; arrastrar y soltar; opción de cabeceras y pies en PDF; persistencia y restablecimiento de preferencias; impresión solo del documento; ancho de 375 px sin desbordamiento; versión de PDF.js 6.5.438; ninguna petición de red; sin errores de consola.

Además: la fuente, partiendo de una instalación limpia de pdfjs-dist 6.5.438 y esbuild 0.28.2, reproduce el mismo SHA-256. `npm audit` sobre pdfjs-dist 6.5.438: 0 vulnerabilidades conocidas en la fecha.

## Incidencia
En la primera ejecución se perdía la negrita y la cursiva de fuentes incrustadas en PDF. Corregido y repetida la serie completa.

## Segunda incidencia
Con un nombre de archivo largo sin espacios, a 375 px de ancho, la página pasaba a 952 px tras cargarlo: la comprobación de ancho anterior solo miraba la página inicial. Corregido (queda en 375 px). Se repitió la serie completa sobre el archivo corregido: 32 superadas, 0 fallos.

## No probado
Firefox, Safari, móviles reales, navegadores antiguos, lectores de pantalla, PDF de otros productores o idiomas no latinos, impresión física. No se ha ensayado un PDF malicioso: la corrección de CVE-2024-4367 se basa en la versión incorporada.
