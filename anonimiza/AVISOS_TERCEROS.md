# Componentes de terceros

| Componente | Versión | Licencia | Texto |
|---|---|---|---|
| PDF.js (pdfjs-dist), Mozilla | 6.5.438, compilación «legacy» | Apache 2.0 | licencias/LICENSE_PDFJS_Apache-2.0.txt |
| core-js (dentro de PDF.js) | 3.51.0 | MIT | licencias/LICENSE_core-js_MIT.txt |
| Decodificador Brotli, Google (dentro de PDF.js) | el incluido en PDF.js | MIT | aviso dentro de ANONIMIZA.html |
| JBIG2, de PDFium (dentro de PDF.js) | el incluido en PDF.js | ver texto | licencias/LICENSE_JBIG2.txt y LICENSE_PDFJS_JBIG2.txt |
| OpenJPEG (dentro de PDF.js) | el incluido en PDF.js | BSD de 2 cláusulas | licencias/LICENSE_OPENJPEG.txt y LICENSE_PDFJS_OPENJPEG.txt |
| qcms (dentro de PDF.js) | el incluido en PDF.js | MIT | licencias/LICENSE_QCMS.txt y LICENSE_PDFJS_QCMS.txt |

Modificación realizada: los módulos `pdf.min.mjs` y `pdf.worker.min.mjs` se han vuelto a empaquetar con esbuild 0.28.2 en formato clásico (IIFE) para incrustarlos en un único archivo HTML. No se ha cambiado su código fuente. Orden exacta: `fuente/regenerar_pdfjs.sh`.

Los avisos completos van también dentro de `ANONIMIZA.html`. La relación de componentes se obtuvo de los mapas de fuentes del paquete; no sustituye a una auditoría de licencias.
