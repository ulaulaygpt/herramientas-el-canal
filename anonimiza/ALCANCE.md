# ANONIMIZA 0.9.4 beta · Alcance de uso

**Naturaleza:** seudonimización documental reversible, local, supervisada. Prueba de concepto. No es anonimización irreversible, garantía de ausencia de datos personales, garantía de licitud ni asesoramiento jurídico. Conservar la correspondencia permite identificar de nuevo a personas y no excluye la aplicación del RGPD. El responsable del tratamiento decide finalidad, base jurídica, destinatarios y medidas apropiadas.

## Detección y tratamiento

- Las reglas y los léxicos no son exhaustivos. Revisa nombres sin rótulo, minúsculas, nombres invertidos, compuestos o fragmentados, identificadores atípicos, tarjetas, fecha de nacimiento, IP, NUSS, matrícula, CIF, correo escrito de manera no estándar, códigos y enlaces. Los resultados sin alertas no certifican ausencia de datos. El contexto puede identificar indirectamente a una persona.
- La parcial se ofrece donde hay una regla definida: DNI, NIE y pasaporte de formato compatible. La orientación española de marzo de 2019 sobre DA 7.ª LOPDGDD inspira esas máscaras; no es una política general de anonimización ni cubre toda la disposición (otros identificadores, notificaciones, supuestos especiales). No hay perfil normativo internacional ni conformidad AEPD certificada. Consulta la [orientación oficial](https://www.aepd.es/documento/orientaciones-da7_0.pdf).
- Ocho idiomas de interfaz: es, gl, ca, va, eu, oc (aranés), en, fr. El idioma elegido determina el perfil; no se garantiza detección multilingüe ni revisión humana nativa. EN/FR son experimentales; revisar especialmente firmas, huellas, series, UUID e IP.
- La extracción y la reconstrucción no conservan necesariamente estructura o formato. No se lee QR, imagen o PDF escaneado; puede perderse contenido gráfico, girado, notas, comentarios, cabeceras, pies, destinos de enlaces y texto borrado registrado. El texto oculto puede reaparecer. Compara siempre con el original.

## Seguridad y custodia

La aplicación procesa localmente; su política CSP bloquea conexiones iniciadas por mecanismos cubiertos por ella. Abrir enlaces externos o correo es una acción voluntaria. No es una auditoría de todos los navegadores o extensiones ni una garantía absoluta de seguridad del dispositivo. Requiere un navegador compatible y contexto seguro para WebCrypto. La ausencia de tráfico observada en pruebas no equivale a garantía universal.

El archivo `.anoeq` v4 contiene material de recuperación con cifrado autenticado AES-256-GCM y derivación PBKDF2-SHA-256 (600.000 iteraciones). La frase de contraseña es responsabilidad del usuario; el mínimo de 12 caracteres no mide robustez. Puede aceptar contraseñas débiles: utiliza una frase larga, única y difícil de adivinar. No hay recuperación de contraseñas perdidas. Nunca compartas clave, `.anoeq`, CSV legado ni informe privado con una IA. Los CSV heredados no están cifrados. No se promete borrado seguro de RAM: cierra explícitamente el archivo de recuperación, no basta siempre con limpiar la entrada del documento.

La aplicación limita a 25 MiB el total de componentes sin cifrar de un contenedor v4; la carga de fuentes está limitada a 50 MiB, 64 MiB por entrada descomprimida, 128 MiB total y 5.000 entradas para archivos comprimidos que procesa. Un archivo cargado puede exceder luego el tamaño de exportación; se mantiene el original bajo custodia. Los mensajes de límite pueden ser genéricos.

## Recuperación y uso de IA

Conserva el original. Si lo incorporas expresamente al archivo cifrado, puedes descargarlo byte a byte; por defecto no se incorpora. El texto reconstruido verificado no equivale al documento original completo. Para un derivado únicamente se sustituyen marcadores completos reconocidos; no se inventan los datos ausentes ni se comprueba la semántica. El recuento de marcadores recuperados no certifica que no falten otros. No se recuperan máscaras parciales mediante el flujo de etiquetas en derivados. Revisa los marcadores que tu IA omita, modifique, repita o cambie de lugar. No compartas información confidencial solo porque se muestre un resultado tratado.

Contacto y sugerencias: contacto@elcanal.es. Sin servicio de soporte ni compromiso de respuesta. No enviar documentos confidenciales, contraseñas ni archivos de recuperación.
