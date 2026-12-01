# ANONIMIZA 0.5.0 beta

Ayuda local para sustituir datos sensibles de un documento por marcadores (por ejemplo, [PERSONA_1]) antes de trabajar con él, y para recuperar después los datos reales.

Autor y titular: Manuel Barrera Anglada · ORCID 0009-0000-8891-7021 · △ El Canal

**Edición:** 0.5.0 beta, diciembre de 2026. DOI de la obra (todas las versiones): 10.5281/zenodo.24650079. El DOI específico de esta versión figura en su ficha de Zenodo.

Otros idiomas: `README.en.md` (English) · `LISEZMOI.fr.md` (français).

## Advertencia principal
**No garantiza la anonimización.** El resultado es, como mucho, una seudonimización: es reversible con la tabla de equivalencias y pueden quedar datos sin detectar o datos que permitan identificar a alguien por el contexto. La revisión humana es obligatoria. No se ha probado con documentos reales.

## Seis opciones de idioma
Español, Galego, Català, Valencià, Euskara y Aranés (selector arriba a la derecha). La opción cambia la interfaz y las reglas de detección; las reglas del castellano se aplican siempre junto a las de la lengua elegida. Las traducciones y reglas en galego, català, valencià, euskara y aranés **no han sido revisadas por una persona competente** en esas lenguas. Cambiar de idioma no altera un resultado ya obtenido: hay un botón para volver a analizar.

## Cómo usarla
1. Abra `ANONIMIZA.html` con un navegador. No requiere instalación ni conexión.
2. Elija el idioma del documento.
3. Elija o arrastre un documento (PDF con texto, DOCX, ODT, TXT, HTML) o pegue el texto.
4. Pulse **Anonimizar** y revise el resultado completo.
5. En **Para revisar** aparecen posibles datos que **no** se han ocultado. Pulse «Ocultar» solo si lo son. Cuando junto al candidato figura el nombre de una lengua, lo ha visto ese otro perfil.
6. Desmarque lo que no sea un dato y añada a mano lo que falte.
7. Descargue en DOCX, ODT, HTML o PDF (mediante la impresión del navegador) y, si la necesita, la tabla de equivalencias.

## Qué intenta detectar
Firmas y códigos de verificación, identificadores fiscales, cuentas bancarias, correos, teléfonos, matrículas, domicilios, empresas, personas (también en campos separados de nombre y apellidos), números de expediente y registro y otros identificadores. La detección se basa en reglas y puede fallar por exceso o por defecto, en especial con nombres de persona, empresas y direcciones.

## Limitaciones conocidas
- Un nombre desconocido, en minúsculas o sin tratamiento, rótulo ni contexto puede quedar visible sin aviso.
- Un nombre de pila que también es una palabra corriente (Rosa, Pilar, Julio…) no se oculta solo en menciones posteriores: se ofrece para revisar.
- Un apellido que aparece solo se sustituye por el marcador del nombre completo: al recuperar los datos vuelve el nombre completo, no el apellido suelto.
- Un domicilio sin número y sin rótulo de domicilio no se oculta.
- En euskera, algunas formas declinadas pueden quedar visibles (se avisa cuando es posible).
- No lee PDF escaneados, ni PDF con contraseña, ni más de 400 páginas. No admite DOC, RTF ni ODP.
- Las imágenes se omiten; pueden perderse formatos. En PDF la estructura se reconstruye y puede tener errores.
- Probada en Chrome sobre Linux; parte de las pruebas, en los motores Firefox y WebKit. No probada en dispositivos reales.

## Archivos que genera y datos sensibles
- Documento: `documento_anonimizado.docx`, `.odt`, `.html` o `.pdf`.
- Tabla de equivalencias: `documento_CLAVE.csv`. **Contiene los datos reales.** No la comparta ni la suba a una IA.
- Todos los documentos producen los mismos nombres: guarde cada documento con su tabla en una carpeta propia.
- El portapapeles, el historial de descargas, las copias del sistema y el documento original quedan fuera del control de la herramienta.

## Privacidad
El contenido se procesa dentro del navegador. La política de seguridad del archivo bloquea las conexiones de red que podría iniciar la propia aplicación. Solo se guardan en el navegador las preferencias de formato y de idioma. Ciérrelo al terminar.

## Descarga e identidad
Al pie de la aplicación, «Descargar esta aplicación (HTML)» genera sin conexión un archivo idéntico byte a byte (mismo SHA-256). Requiere un navegador con `DecompressionStream`. En «Acerca de» figuran autoría, ORCID, DOI, licencia, procedencia y documentación.

## Licencia
© 2026 Manuel Barrera Anglada. Licencia cedida con arreglo a la EUPL 1.2. Ver `LICENCIA.md` y `AVISOS_TERCEROS.md`.
