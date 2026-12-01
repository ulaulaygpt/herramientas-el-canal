# Registro de pruebas · ANONIMIZA 0.5.0 beta

Fecha: 01/12/2026. Pruebas automatizadas escritas y ejecutadas por Claude (Playwright, Linux; Google Chrome y motores Firefox y WebKit de Playwright). Solo documentos sintéticos.
Archivo: ANONIMIZA.html, 2988402 bytes, SHA-256 `5507c30fd898865e88d6da6d1889072a71e6ba7ef48149f29587db42c9dc53af`.

## Realizadas
| Batería | Resultado |
|---|---|
| Permanente de tratamientos y Unicode (seis perfiles) | 2719 superadas, 0 fallos |
| Pruebas nuevas ANO-006 (domicilios, campos, menciones, consolidación) | 178 superadas, 0 fallos |
| Seis opciones de lengua (Chromium, Firefox, WebKit) | 293 y 0 |
| Interfaz e idioma | 110 y 0 |
| Regresión frente a 0.3.2 publicada | 297 y 0 |
| Regresión frente a 0.3.0 | 285 y 12 diferencias conocidas (salida PDF, vacía en 0.3.0) |
| Motores frente a 0.3.3, 0.4.0, 0.4.1, 0.4.2 y 0.4.3 | 72 y 0 en cada una |
| Contenido del PDF | 122 y 0 |
| Secuencia entre documentos | 115 y 0 |
| Validación | 133 y 0 |
| Identidad y descarga autónoma (Chrome, Firefox, WebKit) | 62 y 0 |
| Reconstrucción desde `fuente/` | mismo SHA-256 |

Los casos están escritos por quien desarrolla: no son una validación independiente. Cuando una corrección cambió de forma buscada un resultado anterior (ocultar menciones posteriores, sexta lengua), se actualizó la expectativa de la prueba.

## Corpus de desarrollo (casos conformes, 0.4.3 → 0.5.0; perfiles es, gl, ca, va, eu)
Ningún caso pasa de conforme a no conforme: 96→96 de 100; 67→67 de 100; 86→86 de 160; 46→46 de 100; 65→65 de 70; 79→79 de 160; 43→43 de 100; 22→22 de 25; 159→160 de 190; 97→97 de 130. Muchos casos siguen sin ser conformes.

## Protección de identidades (1050, mismos corpus, aplicación completa)
| | 0.4.3 | 0.5.0 |
|---|---|---|
| Completamente protegidas | 666 | 667 |
| Parcialmente visibles | 19 | 18 |
| No detectadas | 365 | 365 |
| Con resto visible advertido o propuesto | 31 | 308 |
| Con resto visible sin aviso | 353 | 75 |
| Candidatos presentados / útiles | 44 / 41 | 327 / 321 |
| Falsos positivos | 28 | 28 |
| Casos con recuperación no exacta | 36 | 36 |

La mejora principal es de aviso, no de sustitución: la persona que revisa tiene que decidir.

## Frases sin datos ocultadas por error (de 40), 0.4.3 → 0.5.0
Español, gallego y euskera 4→2; catalán y valenciano 6→3; aranés 2 (en 0.4.3, con perfil castellano, 4). Candidatos en esas frases: 5.

## Aranés
16 frases propias escritas a partir de fuentes públicas y conocidas al diseñar el perfil: oculta lo esperado en 15 y conserva lo que debe en 15 de 15. Perfil catalán 9; castellano 5. No mide la calidad real.

## No probado
Documentos reales; móviles y equipos reales; Windows, macOS y Safari reales; lectores de pantalla; revisión lingüística humana; validación independiente; auditoría externa o jurídica; resolución de los DOI desde la aplicación. No se ha repetido en esta edición el diferencial automático de 200.000 combinaciones de la 0.4.3 ni su matriz propia de euskera.

## Historial
Las pruebas de la 0.3.2 acompañan a su depósito (DOI 10.5281/zenodo.24650080).
