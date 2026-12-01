/* ANONIMIZA · © 2026 Manuel Barrera Anglada · SPDX-License-Identifier: EUPL-1.2 */
/* ---------- Identificadores territoriales (España): no dependen del idioma elegido ---------- */
var AN_LETRAS = 'TRWAGMYFPDXBNJZSQVHLCKE';
function anDniOk(num, l){ return AN_LETRAS[parseInt(num, 10) % 23] === l.toUpperCase(); }
function anNieOk(p, num, l){ return anDniOk(({X: '0', Y: '1', Z: '2'})[p.toUpperCase()] + num, l); }
function anCifOk(p, num, c){
  p = p.toUpperCase(); c = c.toUpperCase();
  var d = num.split('').map(Number), sum = 0, i;
  for (i = 0; i < 7; i++){
    if (i % 2 === 0){ var x = d[i] * 2; sum += Math.floor(x / 10) + x % 10; } else sum += d[i];
  }
  var ctl = (10 - sum % 10) % 10, letter = 'JABCDEFGHI'[ctl];
  if ('PQRSWN'.indexOf(p) >= 0) return c === letter;
  if ('ABEH'.indexOf(p) >= 0) return c === String(ctl);
  return c === String(ctl) || c === letter;
}
function anIbanOk(s){
  s = s.replace(/[\s-]/g, '').toUpperCase();
  if (s.length < 15 || s.length > 34 || !/^[A-Z]{2}\d{2}[A-Z0-9]+$/.test(s)) return false;
  var t = s.slice(4) + s.slice(0, 4), rem = 0, i, ch;
  for (i = 0; i < t.length; i++){
    ch = t.charCodeAt(i);
    var v = ch >= 65 ? String(ch - 55) : t[i];
    for (var j = 0; j < v.length; j++) rem = (rem * 10 + Number(v[j])) % 97;
  }
  return rem === 1;
}

/* Cuenta española (CCC), NIF/NIE/CIF, catastro, teléfonos y matrículas */
function anTerritorio(cat, text, add){
  var m, re;
  if (cat === 'ccc'){
    re = /(?<!\d)\d{4}[\s-]?\d{4}[\s-]?\d{2}[\s-]?\d{10}(?!\d)/g;
    while ((m = re.exec(text))) add(m.index, m.index + m[0].length, 'iban');
  }
  if (cat === 'nif'){
    var cue = /(?:NIF|CIF|DNI|NIE|N\.I\.F\.|C\.I\.F\.|D\.N\.I\.)[\s:.\-ºnº]*$/i;
    re = /(?<![A-Za-z0-9])(\d{2}\.?\d{3}\.?\d{3})[\s-]?([A-Za-z])(?![A-Za-z0-9])/g;
    while ((m = re.exec(text))){
      var num = m[1].replace(/\./g, '');
      if (anDniOk(num, m[2]) || cue.test(text.slice(Math.max(0, m.index - 14), m.index))) add(m.index, m.index + m[0].length, 'nif', num + m[2].toUpperCase());
    }
    re = /(?<![A-Za-z0-9])([XYZxyz])[\s-]?(\d{7})[\s-]?([A-Za-z])(?![A-Za-z0-9])/g;
    while ((m = re.exec(text))){
      if (anNieOk(m[1], m[2], m[3]) || cue.test(text.slice(Math.max(0, m.index - 14), m.index))) add(m.index, m.index + m[0].length, 'nif', (m[1] + m[2] + m[3]).toUpperCase());
    }
    re = /(?<![A-Za-z0-9])([ABCDEFGHJNPQRSUVWabcdefghjnpqrsuvw])[\s-]?(\d{7})[\s-]?([0-9A-Ja-j])(?![A-Za-z0-9])/g;
    while ((m = re.exec(text))){
      if (anCifOk(m[1], m[2], m[3]) || cue.test(text.slice(Math.max(0, m.index - 14), m.index))) add(m.index, m.index + m[0].length, 'nif', (m[1] + m[2] + m[3]).toUpperCase());
    }
  }
  if (cat === 'refcod'){
    re = /(?<![A-Za-z0-9])(?:\d{4}\/[A-Z]{2,8}\/\d{2,}|[A-Z]{2,8}[-\/]\d{4}[-\/]\d{3,})(?![A-Za-z0-9])/g;
    while ((m = re.exec(text))) add(m.index, m.index + m[0].length, 'ref');
  }
  if (cat === 'catastro'){
    re = /(?<![A-Za-z0-9])\d{7}[A-Z]{2}\d{4}[A-Z]\d{4}[A-Z]{2}(?![A-Za-z0-9])/g;
    while ((m = re.exec(text))) add(m.index, m.index + m[0].length, 'otroid');
  }
  if (cat === 'tel'){
    re = /(?<![\d.,])(?:(?:\+|00)34[\s.\-]?)?[6-9]\d{2}(?:[\s.\-]?\d{3}[\s.\-]?\d{3}|[\s.\-]?\d{2}[\s.\-]?\d{2}[\s.\-]?\d{2})(?!\d|,\d)/g;
    while ((m = re.exec(text))) add(m.index, m.index + m[0].length, 'tel', m[0].replace(/\D/g, '').replace(/^(0034|34)(?=\d{9}$)/, ''));
  }
  if (cat === 'matricula'){
    re = /(?<![A-Za-z0-9])\d{4}[\s-]?[BCDFGHJKLMNPRSTVWXYZ]{3}(?![A-Za-z0-9])/g;
    while ((m = re.exec(text))) add(m.index, m.index + m[0].length, 'matricula', m[0].replace(/[\s-]/g, ''));
  }
}

/* Topónimos reales que empiezan por un nombre de pila. Escritos completos y sin tratamiento no son personas. */
var AN_TOPONIMOS = ['SANTIAGO DE COMPOSTELA', 'SANTIAGO DE LA RIBERA', 'SANTIAGO DEL TEIDE', 'SANTIAGO DE ALCANTARA', 'SANTIAGO DEL CAMPO',
  'SANTIAGO DE CALATRAVA', 'SANTIAGO DE LA ESPADA', 'SANTIAGO DEL COLLADO', 'SANTIAGO DE CUBA', 'SANTIAGO DE CHILE'];
