# SENDA 0.6.1 beta

Organizador de accesos y recursos. Reúne en una página los enlaces y archivos que una persona u organización usa a diario, ordenados por módulos y con buscador.

Autor y titular: Manuel Barrera Anglada · ORCID 0009-0000-8891-7021 · △ El Canal

**Edición:** 0.6.1 beta, preparada el 29/11/2026. DOI 10.5281/zenodo.24650071 (reservado en Zenodo; se activa al publicarse el depósito).

Otros idiomas: `README.en.md` (English) · `LISEZMOI.fr.md` (français).

## Cómo usarla
1. Copie `SENDA.html` en una carpeta (propia o compartida) y ábralo con Chrome. No requiere instalación ni cuenta.
2. Pulse **Editar** e indique esa misma carpeta. El navegador pedirá permiso.
3. Añada, edite y ordene recursos y módulos. Al guardar se escriben en la carpeta `recursos.json` (fuente de verdad), `recursos.js` (copia de lectura) y la subcarpeta `versiones` (revisiones anteriores).

Los 16 recursos iniciales son ejemplos y pueden cambiarse o eliminarse. SENDA no depende de ellos.

## Privacidad y red
La página no envía datos ni carga recursos de Internet, y no incluye analítica ni seguimiento. Funciona sin conexión. Abrir un recurso web o el enlace «Herramientas de El Canal» sí navega a ese sitio. El navegador recuerda localmente la carpeta autorizada.

## Seguridad
- **`recursos.js` se ejecuta como código JavaScript** al abrir la página. Quien pueda escribir en la carpeta puede hacer que se ejecute código en el navegador de todos los que abran SENDA. Limite el permiso de escritura a personas de confianza.
- El archivo no incorpora una política de seguridad de contenido (CSP).
- SENDA no comprueba si un enlace es legítimo ni protege contra suplantaciones (phishing). Revise los destinos antes de añadirlos o usarlos.

## Limitaciones
- Para editar necesita un navegador con selección de carpetas (File System Access API), como Chrome o Edge de escritorio.
- No hay edición simultánea: si el listado cambió fuera de SENDA, no se sobrescribe y hay que volver a conectar.
- El navegador puede impedir abrir enlaces `file://` desde la página según su configuración.
- La importación desde HTML es aproximada.
- Los enlaces iniciales pueden dejar de ser válidos con el tiempo (comprobados el 29/11/2026).
- Regresión automatizada en Chrome 153 sobre Linux; la descarga autónoma se probó además con los motores Firefox y WebKit en Linux. No probada en Firefox o Safari reales, móviles reales ni navegadores antiguos. Carpeta simulada; no probada en Windows ni en unidades de red reales.
- Beta. Se ofrece sin garantía de resultado.

## Descarga e identidad
Al pie de la aplicación, «Descargar esta aplicación (HTML)» genera dentro del navegador, sin conexión, un archivo idéntico byte a byte al publicado (mismo SHA-256). Requiere un navegador con `DecompressionStream`; si falta, la aplicación lo indica y no sustituye la descarga por «Guardar página», que podría incluir datos del usuario. En «Acerca de» figuran autoría, ORCID, DOI, publicación en Zenodo, El Canal, licencia, procedencia y documentación. El archivo ocupa más porque contiene una copia comprimida de sí mismo.
La copia no incluye su listado de recursos: conserve aparte `recursos.json` y `recursos.js`.

## Licencia
© 2026 Manuel Barrera Anglada. Licencia cedida con arreglo a la EUPL 1.2. Ver `LICENCIA.md`.
