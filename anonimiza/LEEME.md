# ANONIMIZA 0.3.2 beta

Ayuda local para sustituir datos sensibles de un documento por marcadores (por ejemplo, [PERSONA_1]) antes de trabajar con él, y para recuperar después los datos reales.

Autor y titular: Manuel Barrera Anglada · ORCID 0009-0000-8891-7021 · △ El Canal

**Edición:** 0.3.2 beta, preparada el 29/11/2026. DOI 10.5281/zenodo.24650080 (reservado en Zenodo; se activa al publicarse el depósito).

Otros idiomas: `README.en.md` (English) · `LISEZMOI.fr.md` (français).

## Advertencia principal
**No garantiza la anonimización.** El resultado es, como mucho, una seudonimización: es reversible con la tabla de equivalencias y pueden quedar datos sin detectar o datos que permitan identificar a alguien por el contexto. La revisión humana es obligatoria. No se ha probado con documentos reales.

## Cómo usarla
1. Abra `ANONIMIZA.html` con un navegador. No requiere instalación ni conexión.
2. Elija o arrastre un documento (PDF con texto, DOCX, ODT, TXT, HTML) o pegue el texto.
3. Pulse **Anonimizar**, revise el resultado, desmarque o añada datos.
4. Descargue en DOCX, ODT, HTML o PDF (mediante la impresión del navegador).

## Qué intenta detectar
Firmas y códigos de verificación, identificadores fiscales, cuentas bancarias, correos, teléfonos, matrículas, domicilios, empresas, personas, números de expediente y registro y otros identificadores. La detección se basa en reglas y puede fallar por exceso o por defecto, en especial con nombres de persona, empresas y direcciones.

## Archivos que genera y datos sensibles
- Documento: `documento_anonimizado.docx`, `.odt`, `.html` o `.pdf`.
- Tabla de equivalencias: `documento_CLAVE.csv`. **Contiene los datos reales.** No la comparta ni la suba a una IA.
- Todos los documentos producen los mismos nombres. Si ya existe un archivo, el navegador puede numerarlo (por ejemplo, «(1)») y **la numeración del documento y la de su tabla pueden no coincidir**: guarde cada pareja en su propia carpeta o renómbrela al descargarla.
- El nombre «.pdf» es el que se propone al imprimir; el navegador permite cambiarlo y el comportamiento puede variar.
- El portapapeles, el historial de descargas, las copias del sistema y el documento original quedan fuera del control de la herramienta.

## Privacidad
El contenido se procesa dentro del navegador. La política de seguridad del archivo bloquea las conexiones de red que podría iniciar la propia aplicación. Solo se guarda en el navegador la preferencia de formato. «Limpiar» o cargar otro documento vacía la lista, las correcciones manuales y los cuadros de recuperación de datos. Los datos permanecen en la memoria del navegador mientras la pestaña esté abierta: ciérrela al terminar.

## Limitaciones
- No lee PDF escaneados, ni PDF con contraseña, ni más de 400 páginas. No admite DOC, RTF ni ODP.
- Las imágenes se omiten; pueden perderse formatos. En PDF la estructura se reconstruye y puede tener errores.
- Regresión automatizada en Chrome 153 sobre Linux; la descarga autónoma y la carga de documentos de prueba se probaron además con los motores Firefox y WebKit en Linux. No probada en Firefox o Safari reales, móviles reales ni navegadores antiguos. Versión beta, sin garantía.
- Se ofrece sin garantía.

## Descarga e identidad
Al pie de la aplicación, «Descargar esta aplicación (HTML)» genera dentro del navegador, sin conexión, un archivo idéntico byte a byte al publicado (mismo SHA-256). Requiere un navegador con `DecompressionStream`; si falta, la aplicación lo indica y no sustituye la descarga por «Guardar página», que podría incluir datos del usuario. En «Acerca de» figuran autoría, ORCID, DOI, publicación en Zenodo, El Canal, licencia, procedencia y documentación. El archivo ocupa más porque contiene una copia comprimida de sí mismo.

## Licencia
© 2026 Manuel Barrera Anglada. Licencia cedida con arreglo a la EUPL 1.2. Ver `LICENCIA.md` y `AVISOS_TERCEROS.md`.
