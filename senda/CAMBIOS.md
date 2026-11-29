# Cambios

## 0.6.1 beta (29/11/2026)
Edición autónoma e identidad
- Botón «Descargar esta aplicación (HTML)»: genera sin conexión una copia idéntica al archivo publicado.
- Panel «Acerca de» ampliado: versión, autoría, ORCID, El Canal, DOI, publicación en Zenodo, licencia, procedencia, PTC y documentación.
- Número de versión actualizado. Sin cambios en el procesamiento, en los formatos ni en los documentos que genera la aplicación.
- Se añade `fuente/` con la plantilla y el guion de construcción.

## 0.6.0 beta (29/11/2026)
Licencia
- Esta edición se prepara para distribuirse con la EUPL 1.2: aviso en la cabecera y el pie de la aplicación, en el código fuente y en la documentación. Sin cambios de funcionamiento.

Alcance
- SENDA se presenta como organizador genérico de accesos y recursos.
- Catálogo inicial nuevo, de 16 ejemplos en los mismos seis módulos. Se retiran los recursos específicos de contratación pública, varios recursos institucionales y los enlaces relativos a otras herramientas. Se añaden «Herramientas de El Canal» y «BOE · Buscador de legislación consolidada».

Editorial
- El selector de herramientas se sustituye por la identidad de El Canal y un enlace a https://elcanal.es/herramientas/.

Funcionamiento
- Se retira el código que interceptaba los enlaces a archivos HTML de otras herramientas y mostraba un aviso: ahora esos enlaces del usuario se abren con normalidad.
- Corregido el aviso «Los 14 enlaces iniciales ya están presentes», que muestra el número real.

Datos existentes
- El formato `senda-recursos-v1` no cambia. Un `recursos.json` creado con la 0.5 se carga íntegro y no se modifica al conectar.
- «Recuperar enlaces iniciales» ofrece los del catálogo nuevo que falten, sin borrar los propios. Los catálogos con revisión 1 o 2 reciben además esa oferta al conectar, como ya ocurría; si se cancela, no se escribe nada.

## 0.5 beta
Edición pública preparada el 23/11/2026 (SHA-256 de SENDA.html: 14dd9041291ea3f4cb903af141c5176aeabc471f910fba003dc7d1d438474101).
