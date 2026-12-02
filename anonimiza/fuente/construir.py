#!/usr/bin/env python3
# ANONIMIZA · © 2026 Manuel Barrera Anglada · SPDX-License-Identifier: EUPL-1.2
"""Genera ANONIMIZA.html a partir de plantilla.html, i18n.js, perfiles, territorio, motor, anon_ui.js, dx_pdf.js y PDF.js (vendor/).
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
import json
ORDEN = ('gl', 'ca', 'va', 'eu', 'oc', 'en', 'fr')
catalogo = json.loads(leer('idiomas/catalogo_es.json'))
assert len(set(catalogo)) == len(catalogo)
idiomas = [json.loads(leer('idiomas/%s.json' % i)) for i in ORDEN]
for x in idiomas:
    falta = set(catalogo) - set(x['textos']); sobra = set(x['textos']) - set(catalogo)
    assert not falta and not sobra, (x['id'], sorted(falta)[:3], sorted(sobra)[:3])
j = lambda v: json.dumps(v, ensure_ascii=False, indent=1).replace('</', '<\\/')
registro = ('var AN_CLAVES = {};\n' + j(catalogo) + '.forEach(function(k){ AN_CLAVES[k] = 1; });\n'
    + 'var AN_NOMBRE_IDIOMA = ' + j(dict([('es', 'Español')] + [(x['id'], x['nombre']) for x in idiomas])) + ';\n'
    + 'var AN_LANG = ' + j(dict([('es', 'es')] + [(x['id'], x['lang']) for x in idiomas])) + ';\n'
    + 'var AN_TXT = ' + j({x['id']: x['textos'] for x in idiomas}) + ';\n')
# El núcleo se genera uniendo perfiles, territorio y motor, en este orden fijo.
NUCLEO = ('perfil_es.js', 'perfil_gl.js', 'recursos_catval.js', 'perfil_ca.js', 'perfil_va.js', 'perfil_eu.js', 'perfil_oc.js', 'perfil_en.js', 'perfil_fr.js', 'territorio_es.js', 'territorio_ext.js', 'motor.js')
core = '/* GENERADO a partir de ' + ', '.join(NUCLEO) + ': no editar */\n' + '\n'.join(leer(n) for n in NUCLEO)
with open(os.path.join(A, 'anon_core.js'), 'w', encoding='utf-8', newline='') as f:
    f.write(core)
for marca, texto in (('/*@ANONCORE@*/\n', leer('i18n.js') + registro + core), ('/*@ANONUI@*/\n', leer('anon_ui.js'))):
    assert t.count(marca) == 1
    t = t.replace(marca, texto)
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
