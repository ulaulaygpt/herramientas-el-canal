# △ ANONIMIZA 0.9.4 beta
## Seudonimización documental reversible

Protección documental local · Prueba de concepto gratuita e independiente de El Canal.

ANONIMIZA ayuda a separar los datos identificativos del contenido de un documento antes de trabajar con él, por ejemplo, con una IA. Propone datos para revisión humana, permite decidir cuáles proteger y conserva las correspondencias en un archivo de recuperación cifrado que permanece bajo custodia del usuario. No garantiza una anonimización irreversible ni el cumplimiento de una norma jurídica. Los documentos seudonimizados pueden seguir conteniendo datos personales.

### Inicio rápido

1. Abre `ANONIMIZA.html` en un navegador compatible con WebCrypto. No requiere instalación, cuenta ni conexión para el procesamiento; los enlaces externos sí necesitan conexión. Guarda el HTML como archivo local si deseas utilizarlo sin red.
2. Carga DOCX, ODT, PDF con texto, TXT o HTML, o pega texto. Pulsa **Proteger datos**. Selecciona el idioma apropiado antes de analizar el documento. Los perfiles inglés y francés son experimentales.
3. Revisa cada dato, decide **Completa**, **Parcial** (solo donde exista regla, DNI/NIE y determinados pasaportes) o **Conservar**. Añade manualmente los datos omitidos. Compara el resultado entero con el original, aunque no haya avisos. La detección de nombres sin cargo o rótulo es incompleta.
4. Exporta el documento tratado y guarda el archivo `.anoeq` con una frase de contraseña robusta, única y larga. Decide si deseas incorporar el original exacto al archivo cifrado; no es necesario incorporarlo para recuperar el texto protegido. No compartas el archivo de recuperación, la contraseña ni el informe privado con una IA. Conserva también el original de forma segura.
5. Si trabajas con una IA, copia la instrucción disponible en Descargar. Pídele que preserve todos los marcadores completos, incluidos códigos, signos y referencias, sin alterarlos ni intercambiarlos. Revisa el resultado y no atribuyas a la herramienta la capacidad de verificar el significado del trabajo de la IA.
6. Para recuperar, carga el `.anoeq` y pulsa **Recuperar datos**. Introduce la contraseña; consulta el informe, descarga archivos contenidos o selecciona un documento tratado/derivado. Comprueba el resultado. Cierra el archivo de recuperación explícitamente al terminar.

### Tres operaciones de recuperación distintas

- **Original exacto:** descarga los bytes del archivo de origen solo si decidiste incluirlo.
- **Texto tratado sin cambios:** la reconstrucción verificada contrasta el texto extraído con las correspondencias y las referencias conservadas; no reproduce necesariamente el formato ni los elementos del archivo original.
- **Documento derivado:** restaura únicamente marcadores completos reconocidos. Si una IA elimina, modifica o intercambia un marcador, puede perderse la correspondencia; no se certifica fidelidad semántica. Las máscaras parciales no se restituyen mediante este mecanismo de marcadores. Un resultado derivado requiere revisión.

### Alcance y límites

Es una ayuda supervisada, no un sistema de anonimización automática. Puede dejar nombres, datos e identificadores sin detectar. No lee QR, imágenes ni PDF escaneados; puede omitir texto girado, gráficos, notas, comentarios, cabeceras, pies, enlaces y cambios registrados. El texto oculto puede aparecer visible. Las traducciones y los perfiles no españoles no han sido revisados por hablantes nativos; interfaz y perfil de detección están vinculados. No cubre todos los formatos de identificación, ni las notificaciones por anuncios ni los procedimientos de protección especial. Revisa la norma aplicable y el riesgo de reidentificación. No es un producto oficial ni certificado por la AEPD. Consulta `PRUEBAS.md` y `ALCANCE.md`.

### Licencia, autoría y contacto

© 2026 Manuel Barrera Anglada · ORCID [0009-0000-8891-7021](https://orcid.org/0009-0000-8891-7021) · [El Canal](https://elcanal.es/). Software EUPL 1.2; componentes de terceros con sus propias licencias. Dirección y decisiones humanas: Manuel Barrera Anglada; asistencia de ChatGPT (OpenAI) y Claude (Anthropic), incluidos desarrollo, pruebas y revisión adversarial diferenciada. Las IA no son autoras. Véase `CREDITOS_Y_PROCEDENCIA.md`.

Contacto y sugerencias: **contacto@elcanal.es**. Sin soporte técnico ni compromiso de respuesta. No envíes documentos confidenciales, contraseñas ni archivos de recuperación. Software beta, sin garantía, en los términos de la licencia.

## Referencias

- [DOI de esta versión](https://doi.org/10.5281/zenodo.24919073) · [DOI de concepto (familia de versiones)](https://doi.org/10.5281/zenodo.24650079).
- [Pre-release en GitHub](https://github.com/ulaulaygpt/herramientas-el-canal/releases/tag/v0.9.4-beta).
- El HTML contiene el código operativo de F5n. [`fuente/`](fuente/README.md) es un archivo histórico, no una receta de construcción de F5n.
