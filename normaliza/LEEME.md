# NORMALIZA 1.3.2

Normalizador de textos y documentos. Toma un texto pegado o un documento y le da un formato uniforme, para copiarlo o descargarlo.

Autor y titular: Manuel Barrera Anglada · ORCID 0009-0000-8891-7021 · △ El Canal

**Edición:** 1.3.2, preparada el 29/11/2026. DOI 10.5281/zenodo.24650052 (reservado en Zenodo; se activa al publicarse el depósito).

Otros idiomas: `README.en.md` (English) · `LISEZMOI.fr.md` (français).

## Cómo usarla
Abra `NORMALIZA.html` con un navegador. No requiere instalación, cuenta ni conexión a Internet.

## Qué hace
- Lee texto pegado y archivos ODT, DOCX, PDF con texto, TXT y HTML.
- Unifica fuente, tamaño, interlineado, alineación, sangría y espaciado, con ajustes predefinidos o personalizados.
- Copia el resultado (con formato o como texto) y lo descarga en ODT, DOCX, TXT o HTML; en PDF mediante la impresión del navegador.

## Privacidad
El contenido se procesa dentro del navegador. La política de seguridad del archivo bloquea las conexiones de red que podría iniciar la propia aplicación. En el navegador solo se guarda la preferencia de formato. El enlace «Herramientas de El Canal» abre elcanal.es en otra pestaña solo si se pulsa.

## Limitaciones
- No lee PDF escaneados (imagen): no incluye reconocimiento de caracteres.
- No abre PDF protegidos con contraseña. Máximo: 400 páginas.
- En los PDF, párrafos, listas y tablas se reconstruyen a partir de la posición del texto y pueden tener errores. El texto girado en los márgenes se omite.
- Las imágenes se omiten y algunos formatos pueden cambiar. Revise siempre el resultado.
- No admite DOC, RTF ni ODP.
- Regresión automatizada en Chrome 153 sobre Linux; la descarga autónoma y la carga de documentos de prueba se probaron además con los motores Firefox y WebKit en Linux. No probada en Firefox o Safari reales, móviles reales ni navegadores antiguos.
- La compatibilidad con editores web de resoluciones es orientativa.
- Se ofrece sin garantía de resultado.

## Descarga e identidad
Al pie de la aplicación, «Descargar esta aplicación (HTML)» genera dentro del navegador, sin conexión, un archivo idéntico byte a byte al publicado (mismo SHA-256). Requiere un navegador con `DecompressionStream`; si falta, la aplicación lo indica y no sustituye la descarga por «Guardar página», que podría incluir datos del usuario. En «Acerca de» figuran autoría, ORCID, DOI, publicación en Zenodo, El Canal, licencia, procedencia y documentación. El archivo ocupa más porque contiene una copia comprimida de sí mismo.

## Licencia
© 2026 Manuel Barrera Anglada. Licencia cedida con arreglo a la EUPL 1.2. Ver `LICENCIA.md` y `AVISOS_TERCEROS.md`.
