#!/usr/bin/env python3
# ANONIMIZA · © 2026 Manuel Barrera Anglada · SPDX-License-Identifier: EUPL-1.2
"""Genera ANONIMIZA.html a partir de plantilla.html, anon_core.js, anon_ui.js, dx_pdf.js y PDF.js (vendor/).
Uso: python3 construir.py [salida]"""
import hashlib, os, sys
A = os.path.dirname(os.path.abspath(__file__))
def leer(n):
    with open(os.path.join(A, n), encoding='utf-8', newline='') as f:
        return f.read()
libs = [leer('vendor/pdf.iife.js'), leer('vendor/pdf.worker.iife.js')]
assert not any('</script' in x.lower() for x in libs)
t = leer('plantilla.html')
assert t.count('<!--@PDFJS@-->') == 1 and t.count('/*@DXPDF@*/\n') == 1
t = t.replace('/*@DXPDF@*/\n', leer('dx_pdf.js'))
for marca, archivo in (('/*@ANONCORE@*/\n', 'anon_core.js'), ('/*@ANONUI@*/\n', 'anon_ui.js')):
    assert t.count(marca) == 1
    t = t.replace(marca, leer(archivo))
avisos = leer('vendor/AVISOS_TERCEROS.txt')
assert '-->' not in avisos
t = t.replace('<!--@PDFJS@-->', '<!--\n' + avisos + '-->\n' + '\n'.join('<script>' + x + '</script>' for x in libs))
salida = sys.argv[1] if len(sys.argv) > 1 else os.path.join(A, '..', 'ANONIMIZA.html')
with open(salida, 'w', encoding='utf-8', newline='') as f:
    f.write(t)
# Descarga autónoma: se incrusta en el propio archivo una copia comprimida de sí mismo (sin ese bloque).
import base64, gzip
MARCA = b'<script type="text/plain" id="ec-copia">'
d = open(salida, 'rb').read()
assert d.count(MARCA + b'</script>') == 1 and d.count(MARCA) == 1
c = base64.b64encode(gzip.compress(d, 9, mtime=0))
open(salida, 'wb').write(d.replace(MARCA + b'</script>', MARCA + c + b'</script>'))
d = open(salida, 'rb').read()
print(len(d), hashlib.sha256(d).hexdigest())
