# Evidencia y límites de validación · 0.9.4 beta

## Cadena de candidatos

F5m auditado por Claude (ANO-019, 07/12/2026): SHA-256 `80de4625b705fb3ab5f51e4011f32c2d180b60a0de119fa8c95c6421e46047c7`. Dictamen: APTO CON CONDICIONES para beta, sin P0/P1 confirmados. Las condiciones eran verificar DOI y bytes publicados, comunicar expresamente detección incompleta y decisión humana sobre ese riesgo. No es auditoría criptográfica externa ni revisión jurídica.

F5n editorial, candidato de distribución: SHA-256 `296f20715e0b2d4550595e804ce43668bc18c1cb201511be9795be2a0baddc92`, 3.678.595 bytes. F5n añade subtítulo y contacto, aviso de prueba de concepto/sin soporte y traducciones correspondientes. No modifica detección, extracción, cifrado, recuperación, exportación, CSP, favicon ni CSS. El HTML original se recupera exactamente retirando los cinco cambios editoriales y el payload recursivo; se ha reconstruido la autocopia. F5m y F5n tienen dictámenes separados. El contraste independiente de F5n se resume más abajo.

## F5m · resultados de Claude

- 2.153 casos históricos, 0 regresiones frente al criterio de la base comparada; 1.470 conformes, 683 no conformes, 1.109 recuperaciones verificadas. No representa 2.153 éxitos de detección.
- Muestra de 59 nombres de la corrección: 59/59 tratados, 20/20 antes fallidos recuperados exactos desde UI. Otra muestra de 223 nombres: en «Consta el escrito de X Herrera Calvo…», 126 no tratados (56,5%); tras «Interesado:», 5 no tratados; tras «Fdo.:», ninguno. No extrapolar porcentajes al conjunto de documentos. Las variantes de dos palabras, inversión, fragmentación y minúsculas siguen siendo débiles. H01 mitigado mediante aviso, no resuelto en general.
- Ciclo real WebCrypto en Chromium, Firefox 155 y WebKit 26.6 (Linux), clave incorrecta/archivo alterado rechazados; restauración y descargas exactas en pruebas. Pruebas de entrada común, doble clic, cierre y recuperación de derivados; CSP sin cambios, 0 peticiones durante procesamiento, almacenamiento vacío en ensayos. Ocho idiomas y emulación móvil a 375 px.

## F5n · controles propios de cierre editorial

- 16/16 controles de texto localizado y anchura (ocho idiomas × 1280/375 px); 28/28 comprobaciones de interfaz, ayuda IA, copia, CSV legado y recuperación derivada; 0 errores JavaScript y 0 peticiones observadas. Autodescarga idéntica en dos pruebas. Los ensayos se ejecutaron con Chromium `set_content` no seguro: en la prueba de protección se instrumentó disponibilidad y hash SHA-256. No constituye un nuevo ciclo WebCrypto integral; el ciclo real independiente anterior se refiere al hash F5m.
- Comprobación estructural de reversión exacta, scripts originales intactos salvo tabla de traducción editorial, CSS, favicon y CSP idénticos. HTML de autocopia reconstruido.

## No probado o no resuelto

No se ha realizado una auditoría criptográfica especializada ni un dictamen jurídico. No se han revisado traducciones por nativos, accesibilidad con lector de pantalla, Safari real, móviles reales ni pegado real en Firefox. La evaluación independiente de esta edición se hizo con datos sintéticos, no con documentos reales restringidos. Las limitaciones de detección, contraseñas débiles, formatos, límites, correspondencia de idiomas y recuperación derivada permanecen. La revisión humana del texto completo es necesaria.

## F5n · contraste independiente (Claude/Anthropic, 07/12/2026)

- Sobre la huella exacta arriba indicada: apta con condiciones para beta; sin defectos P0/P1 confirmados. Autodescarga idéntica.
- WebCrypto real en Chromium 158, 17/17 controles del ciclo de protección y recuperación. Contraseña errónea y archivo alterado rechazados; restauración de texto y recuperación de original verificadas en la muestra.
- Cuatro corpus sintéticos en la comparación diferencial F5m/F5n, sin diferencias tras normalizar referencias aleatorias. Quedaron visibles nombres de pila en 107/231 casos en frase ordinaria, 21/231 tras «Interesado:» y 0/231 tras «Fdo.:». Son observaciones de una muestra, no tasas generalizables. La detección de nombres sin rótulo o cargo sigue siendo incompleta.
- Firefox, WebKit y los 2.153 casos históricos no se repitieron sobre F5n. No hay auditoría criptográfica externa ni garantía jurídica. Revisar el texto completo antes de compartir, incluso si no aparecen avisos.
