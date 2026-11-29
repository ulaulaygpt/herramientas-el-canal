# Cambios

## 1.3.2 (29/11/2026)
Edición autónoma e identidad
- Botón «Descargar esta aplicación (HTML)»: genera sin conexión una copia idéntica al archivo publicado.
- Panel «Acerca de» ampliado: versión, autoría, ORCID, El Canal, DOI, publicación en Zenodo, licencia, procedencia, PTC y documentación.
- Número de versión actualizado. Sin cambios en el procesamiento, en los formatos ni en los documentos que genera la aplicación.

## 1.3.1 (29/11/2026)
Licencia
- Esta edición se prepara para distribuirse con la EUPL 1.2: aviso en la cabecera y el pie de la aplicación, en el código fuente y en la documentación. Sin cambios de funcionamiento.

Cambios técnicos
- Lector de PDF actualizado de PDF.js 3.11.174 a 6.5.438. La versión anterior es previa a la corrección de la vulnerabilidad CVE-2024-4367 (corregida en 4.2.67).
- Adaptación del lector a la nueva interfaz: cierre de la tarea de lectura, descarga auxiliar y WebAssembly desactivados, y propiedades de fuente activadas para conservar la detección de negrita y cursiva en fuentes incrustadas (fallo detectado en pruebas y corregido).
- Nueva organización del código fuente: plantilla, lector de PDF, bibliotecas y un único script de construcción reproducible.
- Corrección en móvil: un nombre de archivo largo sin espacios ensanchaba la página al cargarlo (fallo ya presente en la 1.3.0). Se añade `#dropMsg{overflow-wrap:anywhere}`. Modificación posterior a la primera candidata del 29/11/2026 (SHA-256 c11ed944…), que queda sustituida.

Cambios editoriales
- Se retira el selector de la familia de herramientas anterior. Quedan la identidad de El Canal y un enlace a https://elcanal.es/herramientas/.
- Se retira el aviso sobre el «paquete combo».
- El enlace «Volver a El Canal» apunta a la dirección completa del catálogo.
- Se añaden las menciones a componentes de terceros.

Sin cambios previstos en las funciones de normalización.

## 1.3.0
Incorpora la lectura de PDF con texto. Edición pública preparada el 23/11/2026 (SHA-256 de NORMALIZA.html: 121585898f135b2c5f6b9ac57dcb929d493e05163b9db8d5d42b82cb8529a898).
