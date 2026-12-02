# Registro de pruebas · ANONIMIZA 0.7.0 beta

Fecha: 02/12/2026. Pruebas automatizadas escritas y ejecutadas por Claude (Playwright, Linux, Google Chrome sin conexión, texto pegado). Solo documentos sintéticos.
Archivo: ANONIMIZA.html, 3098160 bytes, SHA-256 `5c3c6cfc69040a972552544a42dfa59da499712074fd72080b4bc61993b14130`.
Se parte de la edición 0.5.0 beta (SHA-256 de ANONIMIZA.html `5507c30fd898865e88d6da6d1889072a71e6ba7ef48149f29587db42c9dc53af`).

## Corpus de desarrollo (redactado por Claude)
| Corpus | Interfaz | Casos conformes |
|---|---|---|
| Inglés (30 casos) | English | 29 de 30 |
| Francés (28 casos) | Français | 28 de 28 |
| Negativos (10 frases sin datos) | English y Français | 10 de 10 en cada una |
El caso inglés no conforme (E20) oculta ahora el número de empresa rotulado («company number 01234567»), por el criterio de ocultar todo identificador reconocible con rótulo explícito; se mantiene la expectativa original y se registra la rectificación.

## Corpus de reserva independiente (115 casos redactados por ChatGPT; Claude no lo vio hasta ejecutarlo)
Primera ejecución, candidata 0.6.0 sin ajustar (SHA-256 `407fb2b49ab7bb28f20616d550ed712c36992548d678dedd0b45e6a352a377bd`; corpus `c22cbe4aac7795c27443d3573a0cdc11cb5215363f4c57dbf6d6e1eb7421702e`): inglés 24 de 35, francés 21 de 35, mixtos 3 de 15, negativos 30 de 30 sin falsos positivos en inglés, francés y español.
Tras las correcciones de esta edición esos 115 casos dejan de ser independientes y pasan a regresión: inglés 29 de 35, francés 27 de 35, mixtos 7 de 15, negativos 30 de 30 en cada interfaz (inglés, francés, español).
Casos no resueltos conocidos: bloque de firma electrónica eliminado entero (R025, R060); nombres en minúsculas con nombre de pila no listado, que se ofrecen para revisar (R028, R038, R063, R084); matrículas y referencia de nómina ocultas con otra categoría (R017, R052, R063); direcciones o formas jurídicas en documentos mixtos (R076, R078, R079); números de prueba inválidos o ajenos (R080, R083, R085).
El arnés cuenta como exceso el apellido suelto de una mención posterior bien ocultado; es un artefacto de medición, no un fallo del motor.

## Regresión frente a la edición 0.5.0
Corpus anteriores de desarrollo y reserva de las seis lenguas (es, gl, ca, va, eu, oc), cada uno en su interfaz: 0 diferencias en el resultado.

## Interfaz
- Ocho opciones de idioma presentes y operativas; texto de interfaz de cada una cargado; 0 errores de página.
- Sin conexión: 0 peticiones de red distintas de archivo, datos o blob durante la carga y el uso.
- Tabla de equivalencias: nombre de archivo, cabeceras y categorías localizados; marcadores idénticos en todos los idiomas.

## Segunda reserva independiente (100 casos redactados por ChatGPT, R201–R300)
Ejecutada por Claude sobre la candidata congelada 0.7.0 beta (SHA-256 del HTML arriba), sin ajustar el motor después de medirla. Corpus SHA-256 `935bd1fee7ab53f6b102c803f41c4cae9f1898ef6ee7c792718f676ba96e8293`.
Casos sin ningún fallo: inglés 19 de 30 (63 %); francés 23 de 35 (66 %); documentos mixtos entre 2 y 5 de 15 según la interfaz usada (ninguna interfaz única cubre bien un documento mixto); negativos 20 de 20 (distintos casos) en cada una de las tres interfaces (inglés, francés, español), sin falsos positivos ni contenido a conservar afectado.
Los fallos son sobre todo omisiones: nombres en minúsculas sin nombre de pila conocido, identificadores con rótulo poco claro, direcciones o formas jurídicas poco habituales, y datos de otro país en documentos mixtos. Los excesos señalados por el arnés (O’Kestrel, Meredith, Mathilde, «M.» ante un nombre) son el apellido o nombre suelto de una mención posterior o el tratamiento, ocultados con su marcador; no afectan a información sustantiva.
Estos porcentajes son de casos sin ningún fallo; no son porcentajes de datos personales protegidos.

## Comprobación funcional final (Claude, Chrome sin conexión)
Documentos sintéticos en inglés y francés, importados como DOCX, ODT y PDF con texto seleccionable: lectura correcta, datos personales ocultos y cifras conservadas; exportación a DOCX, ODT, HTML y PDF (impresión del navegador) sin datos originales y con marcadores; recuperación en sesión correcta tras cambiar de idioma; alta manual de un dato funciona; 0 errores de página y 0 peticiones de red. Contraste funcional propio de ChatGPT: dos documentos sintéticos en Chromium (inglés y francés), resultado correcto.

## No realizado en esta edición
Baterías exhaustivas de PDF, DOCX y ODT; pruebas en Firefox y WebKit (no hay navegadores disponibles en el entorno de pruebas); pruebas en dispositivos reales; revisión humana lingüística en inglés o francés.
