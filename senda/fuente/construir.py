#!/usr/bin/env python3
# SENDA · © 2026 Manuel Barrera Anglada · SPDX-License-Identifier: EUPL-1.2
"""Genera SENDA.html a partir de plantilla.html.
Uso: python3 construir.py [salida]"""
import hashlib, os, sys
A = os.path.dirname(os.path.abspath(__file__))
salida = sys.argv[1] if len(sys.argv) > 1 else os.path.join(A, '..', 'SENDA.html')
t = open(os.path.join(A, 'plantilla.html'), 'rb').read()
open(salida, 'wb').write(t)

# Descarga autónoma: se incrusta en el propio archivo una copia comprimida de sí mismo (sin ese bloque).
import base64, gzip
MARCA = b'<script type="text/plain" id="ec-copia">'
d = open(salida, 'rb').read()
assert d.count(MARCA + b'</script>') == 1 and d.count(MARCA) == 1
c = base64.b64encode(gzip.compress(d, 9, mtime=0))
open(salida, 'wb').write(d.replace(MARCA + b'</script>', MARCA + c + b'</script>'))
d = open(salida, 'rb').read()
print(len(d), hashlib.sha256(d).hexdigest())
