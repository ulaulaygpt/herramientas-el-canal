# Cambios

## 0.9.4 beta · F5n (07/12/2026)

- Protección de localizadores documentales, identificadores y nombres en contextos acotados; avisos de cobertura incompleta y límites de extracción. No detección exhaustiva.
- Integridad de recuperación y contraste de texto, contenedor de recuperación cifrado `.anoeq`, conservación opcional de original exacto y descarga diferenciada de tratado/original/informe; recuperación en documentos derivados con marcadores completos.
- Entrada común para documento o archivo de recuperación; selección integrada de documento derivado; protección contra callbacks obsoletos en apertura y cierre de correspondencias; ayuda copiable para trabajar con IA.
- Ocho idiomas, DOI de versión público en Zenodo, metadatos de indexación y favicon triangular, autodescarga autónoma con identidad exacta.
- Cierre editorial F5n: identidad visual **ANONIMIZA — Seudonimización documental reversible**; conserva subtítulo de protección local, iconos, colores y funcionalidad. Contacto y sugerencias, sin soporte ni compromiso de respuesta. Prueba de concepto.
- Contraste adversarial ANO-019 sobre F5m, apto con condiciones; control de delta editorial sobre F5n. Las limitaciones se documentan en `ALCANCE.md` y `PRUEBAS.md`.

Pendientes para otra versión: detección nominal generalizada e invertida/fragmentada, variantes de IBAN, perfiles lingüísticos independientes de interfaz, cobertura EN/FR, avisos más directos y fortaleza de contraseña, extracción documental, precisión de recuentos en derivados, límites y perfiles normativos por jurisdicción. No son promesas de calendario o soporte.

## 0.7.0 beta (diciembre de 2026) · edición internacional: inglés y francés
- Dos nuevas opciones: English (Reino Unido y Estados Unidos) y Français (Francia, con algún caso de Quebec y Bélgica), con interfaz, ayuda, avisos y perfil propios; ocho opciones en total. Perfiles independientes (sin reglas del castellano).
- Identificadores: NINO, IVA y número de empresa británicos; SSN, ITIN y EIN; NIR, SIREN, SIRET, IVA francés y número BCE belga; pasaporte y permiso de conducir; teléfonos del Reino Unido, Estados Unidos, Francia y Bélgica; matrículas británicas y francesas. Con formato reconocible y rótulo se ocultan aunque no validen los dígitos de control (también IBAN).
- Domicilios con el número delante (Reino Unido y Estados Unidos), apartados postales (PO Box, BP, CS, Cedex), plantas y puertas, código postal británico y estadounidense, y Quebec.
- Documentos mixtos: los identificadores británicos, estadounidenses y franceses se reconocen también desde la interfaz en español y en las demás lenguas ibéricas; los demás perfiles proponen candidatos para revisar.
- Formas jurídicas extranjeras (Ltd, LLC, SAS, SARL, SRL…) en el perfil español.
- Tabla de equivalencias: nombre de archivo, cabeceras y categorías en la lengua de la interfaz; los marcadores no cambian.
- Sin cambios en los resultados de los seis perfiles anteriores sobre los corpus de regresión.

## 0.5.0 beta (diciembre de 2026) · edición multilingüe española
Reúne el trabajo de las candidatas internas 0.4.0 a 0.4.3 y añade:
- Sexta opción: aranés (perfil e interfaz propios, sin revisión de persona competente).
- Los domicilios ya no arrastran importes, cantidades ni frases; domicilio rotulado sin número.
- Campos separados de nombre y apellidos, también en tablas; ya no se oculta el rótulo en lugar del dato.
- El nombre de pila o primer apellido de una persona ya identificada se oculta en menciones posteriores, con marcador propio.
- Detección complementaria: los demás perfiles proponen candidatos para revisar; nunca sustituyen.
- Rangos de portal («1-2») dentro del domicilio.

## 0.4.3-beta candidata interna (30/11/2026, no publicada)
- Tratamientos abreviados en minúscula y nombres en minúscula tras contexto identificativo; nombres desconocidos en minúscula solo como candidatos.
- Nombres tras rótulo, rol o cópula («La interesada es…»), también fuera de los repertorios.
- Domicilios administrativos en minúscula o tras «Domicilio»; piso, letra y código postal.
- Separación de dos personas coordinadas con apellidos compartidos («Pedro y Luis Martín Rey»).
- Panel de posibles datos sin ocultar: la persona usuaria decide; nada se sustituye solo.
- Avisos de formas declinadas visibles y más sufijos en el perfil de euskera.

## 0.4.2-beta candidata interna (30/11/2026, no publicada)
- Catalán y valenciano autónomos sobre un recurso común. Resultado sin cambios en las pruebas respecto de 0.4.1.
- Perfil e interfaz en euskera; motor con tratamientos pospuestos, declinación con raíz conocida y vías con el genérico detrás.
- Denominación BETA visible; el texto inicial indica que requiere revisión humana.
- Batería permanente de tratamientos y Unicode.

## 0.4.1 candidata interna (30/11/2026, no publicada)
- Cuatro opciones: Español, Galego, Català, Valencià. Perfil común catalán/valenciano y variante valenciana.
- Mecanismo común de textos para cualquier idioma; se recuerda localmente el último idioma.
- Apellidos compartidos con marcador de ambigüedad; palabras partidas, guiones invisibles y nombres cruzando párrafos; cortes por verbos y rótulos; topónimos comunes; apellidos que contienen formas jurídicas; aviso de posibles restos.
- También cambia la detección en Español respecto de 0.4.0 (ver informe ANO-003).
- Rendimiento en textos largos en mayúsculas.

## 0.4.0 candidata interna (30/11/2026, no publicada)
- Detección separada en motor universal, identificadores territoriales y perfiles lingüísticos de solo datos; anon_core.js pasa a generarse.
- Primer perfil adicional: gallego (castellano + gallego, en ese orden).
- Selector de interfaz Español/Galego; el perfil queda fijado al analizar y solo cambia si se pide.
- Correcciones en castellano: «don», «doña», «dña.» en minúscula; una forma jurídica pegada y sin puntos cede ante una persona que la contenga.
- Sin cambios: PDF.js, exportadores, marcadores, formato CSV y nombres de archivo. El HTML exportado declara el idioma del perfil.

## 0.3.3 candidata interna (30/11/2026, no publicada)
- anon_core.js: letras Unicode en nombres, empresas y correos; apóstrofo, punto volado, guion y d’/l’ internos; la palabra se toma entera.
- Partículas (de, de la, da, do, dos, i, e, y, van, von, der…); hasta 16 palabras; en mayúsculas se mantiene el tope de 5 palabras de nombre.
- Iniciales tras tratamiento.
- Nombre sin tratamiento: el nombre de pila ya no tiene que ser la primera palabra. Se descarta si le precede una palabra de lugar o entidad (Universidad, Hospital, Calle, San…).
- Dos personas unidas por y/e/i se separan cuando ambas tienen dos palabras o más.
- Propagación y términos manuales: cualquier variante acentuada de cada letra.
- Si un nombre invade una empresa o domicilio, se conserva como persona la parte anterior.
- anon_ui.js: el texto se normaliza a NFC y después se busca (la salida queda en NFC).
- plantilla.html: identificación como candidata interna, sin DOI ni PTC propios.
- Sin cambios: lector PDF, PDF.js, construcción, exportadores, marcadores, formato CSV, disposición de la interfaz.


## 0.3.2 beta (29/11/2026)
Corrección de la exportación a PDF
- El PDF salía en blanco: la regla de impresión ocultaba el bloque que contiene el resultado. Detectado por el titular; ocurría al menos desde la 0.3.0 beta publicada. Ahora se imprime el documento anonimizado completo.
- En el PDF, los marcadores ya no dejan huecos antes de la puntuación.
- No cambia la generación de Word, ODT ni HTML, ni la detección de datos.
- Las pruebas anteriores solo comprobaban que el PDF no contuviera datos personales y no detectaron la página en blanco. Se añade una prueba que exige que aparezca el contenido.

Edición autónoma e identidad
- Botón «Descargar esta aplicación (HTML)»: genera sin conexión una copia idéntica al archivo publicado.
- Panel «Acerca de» ampliado: versión, autoría, ORCID, El Canal, DOI, publicación en Zenodo, licencia, procedencia, PTC y documentación.
- Número de versión actualizado. Aparte de la corrección del PDF, sin cambios en el procesamiento ni en los documentos que genera la aplicación.

## 0.3.1 beta (29/11/2026)
Licencia
- Esta edición se prepara para distribuirse con la EUPL 1.2: aviso en la cabecera y el pie de la aplicación, en el código fuente y en la documentación. Sin cambios de funcionamiento.

Correcciones funcionales de privacidad
- Los archivos descargados ya no toman el nombre del original. Ahora son `documento_anonimizado.*` y `documento_CLAVE.csv`. También son neutros el título del HTML y el título usado al imprimir en PDF. Antes, un dato personal en el nombre del archivo pasaba a las salidas.
- «Limpiar» y la carga o el pegado de un documento nuevo vacían los dos cuadros de recuperación de datos reales, el cuadro de añadido manual, las correcciones manuales y la lista interna del documento anterior. Antes, el texto recuperado seguía en pantalla. Las tablas ya descargadas no se tocan.
- Estas correcciones no mejoran la detección ni convierten el resultado en una anonimización irreversible.

Otros cambios técnicos
- PDF.js actualizado de 3.11.174 a 6.5.438 (la anterior es previa a la corrección de CVE-2024-4367).
- Código fuente reorganizado y construcción reproducible.

Presentación
- Los nombres de archivo largos se ajustan al ancho en pantallas estrechas.
- Se retira el selector de la familia anterior; quedan la identidad de El Canal y un enlace a https://elcanal.es/herramientas/.
- Menciones a componentes de terceros.

El módulo de detección (`anon_core.js`) no se ha modificado.

## 0.3.0 beta
Edición pública preparada el 23/11/2026 (SHA-256 de ANONIMIZA.html: 0dd38c78b3922c149e0ff63473d2830befa465e1459d9ed2019760299ed53402).
