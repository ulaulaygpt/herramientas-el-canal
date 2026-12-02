/* ANONIMIZA · © 2026 Manuel Barrera Anglada · SPDX-License-Identifier: EUPL-1.2 */
/* ---------- Motor universal: Unicode, detección estructural y resolución. Sin DOM y sin listas de ningún idioma ---------- */
var AN_CATS = {
  csv:       {label: 'Firmas y códigos de verificación (CSV)', ph: 'CODIGO'},
  nif:       {label: 'NIF, NIE y CIF', ph: 'NIF'},
  iban:      {label: 'Cuentas bancarias', ph: 'CUENTA'},
  email:     {label: 'Correos electrónicos', ph: 'EMAIL'},
  tel:       {label: 'Teléfonos', ph: 'TELEFONO'},
  dato:      {label: 'Dato (genérico)', ph: 'DATO'},
  ref:       {label: 'Números de expediente, registro, entrada y salida', ph: 'REF'},
  otroid:    {label: 'Otros identificadores (catastro, Seguridad Social)', ph: 'ID'},
  matricula: {label: 'Matrículas', ph: 'MATRICULA'},
  dir:       {label: 'Domicilios', ph: 'DIRECCION'},
  empresa:   {label: 'Empresas', ph: 'EMPRESA'},
  persona:   {label: 'Nombres de persona', ph: 'PERSONA'}
};
var AN_ORDER = ['csv', 'iban', 'nif', 'ref', 'otroid', 'email', 'tel', 'matricula', 'dir', 'empresa', 'persona'];

function anNorm(s){ return s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim().toUpperCase(); }
function anEsc(s){ return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

/* Letras Unicode. Quedan fuera ª y º (categoría Lo) para no confundir ordinales y abreviaturas con nombres */
var AN_LET = '\\p{Lu}\\p{Lt}\\p{Ll}\\p{M}';
var AN_NOLETRA = '(?<![' + AN_LET + '])';

var AN_CODIGO = /(?<![A-Za-z0-9])(?=[A-Z0-9-]*\d)(?=[A-Z0-9-]*[A-Z])[A-Z0-9]{4,}(?:-[A-Z0-9]{3,}){2,}(?![A-Za-z0-9])/g;

/* Combina los perfiles en el orden pedido («es» siempre primero) y compila sus expresiones. Determinista y con caché. */
var AN_COMBINA = {es: ['es'], gl: ['es', 'gl'], ca: ['es', 'ca'], va: ['es', 'va'], eu: ['es', 'eu'], oc: ['es', 'oc'], en: ['en'], fr: ['fr']};
/* Perfiles que releen el documento en la detección complementaria (solo proponen candidatos) */
var AN_COMPLEMENTA = {es: ['gl', 'ca', 'va', 'eu', 'oc'], gl: ['es', 'ca', 'va', 'eu', 'oc'], ca: ['es', 'gl', 'va', 'eu', 'oc'], va: ['es', 'gl', 'ca', 'eu', 'oc'], eu: ['es', 'gl', 'ca', 'va', 'oc'], oc: ['es', 'gl', 'ca', 'va', 'eu'], en: ['es', 'fr'], fr: ['es', 'en']};
/* Identificadores territoriales adicionales por perfil (territorio_ext.js). El territorio español está siempre activo. */
var AN_TERR = {en: ['gb', 'us'], fr: ['fr'], es: ['gb', 'us', 'fr'], gl: ['gb', 'us', 'fr'], ca: ['gb', 'us', 'fr'], va: ['gb', 'us', 'fr'], eu: ['gb', 'us', 'fr'], oc: ['gb', 'us', 'fr']};
var AN_CACHE = {};
var AN_WORD = "[\\p{Lu}\\p{Lt}][" + AN_LET + "0-9&'’·\\-]*\\.?";
/* Palabra de nombre: empieza en mayúscula, admite apóstrofo, punto volado y guion internos (O'Connor, Gal·la, d’Ors) y se toma entera */
var AN_TOK = "(?:[dl]['’ʼ])?[\\p{Lu}\\p{Lt}]\\p{M}*(?:['’ʼ·‐‑\\-]?[" + AN_LET + "])+(?![" + AN_LET + "])";
/* Iniciales tras un tratamiento (D. J. M. García); se excluye «N.I.» de D.N.I. */
var AN_INI = '(?:(?!N\\.\\s?I\\.|D\\.)[\\p{Lu}]\\.\\s?){0,3}';
var AN_MAX_MAYUS = 5; /* en texto todo en mayúsculas no se distingue dónde acaba el nombre */

function anPerfil(id){
  id = AN_COMBINA.hasOwnProperty(id) ? id : 'es';
  if (AN_CACHE[id]) return AN_CACHE[id];
  var ps = AN_COMBINA[id].map(function(k){ return AN_PERFILES[k]; });
  var junta = function(campo){ var v = {}, r = []; ps.forEach(function(p){ (p[campo] || []).forEach(function(x){ if (!v.hasOwnProperty(x)){ v[x] = 1; r.push(x); } }); }); return r; };
  var alt = function(campo){ return '(?:' + junta(campo).join('|') + ')'; };
  var minus = junta('particulas'), part = '(?:' + minus.concat(minus.map(function(x){ return x.toUpperCase(); })).join('|') + ')';
  var seq = AN_TOK + '(?:\\s+(?:' + part + '\\s+){0,3}' + AN_TOK + '){0,15}';
  var sep = junta('separadores');
  var P = {id: id, terr: AN_TERR[id] || [], noper: junta('noper'), stop: junta('stop'), lugar: junta('lugar'), toponimos: AN_TOPONIMOS, nombres: {},
    corte: junta('corte'), comunes: junta('comunes'), rol: junta('rol'), apForma: junta('apellidosForma'), palForma: junta('palabrasForma'), sinDebil: junta('sinDebil')};
  var DEB = junta('debiles');
  P.reDeb = DEB.length ? new RegExp(AN_NOLETRA + '(?:' + DEB.join('|') + ')\\s+(' + seq + ')', 'gu') : null;
  P.reDet = new RegExp('(?:^|[^\\p{L}\\p{M}])(?:(?:' + junta('determinantes').join('|') + ')\\s+|[dl][\'’]\\s*)$', 'iu');
  P.reEnt = new RegExp('(?:' + junta('entidades').join('|') + ')\\s+(?:(?:de|del)\\s+|d[\'’]\\s*)$', 'i');
  ps.forEach(function(p){ p.nombres.split(/\s+/).forEach(function(k){ if (k) P.nombres[k] = 1; }); });
  /* declinación: solo los perfiles que declaran sufijos */
  P.raices = {}; ps.forEach(function(p){ (p.raices || '').split(/\s+/).forEach(function(k){ if (k) P.raices[k] = 1; }); });
  var porLargo = function(l){ return l.slice().sort(function(a, b){ return b.length - a.length; }); };
  P.sufV = porLargo(junta('sufijosV')); P.sufC = porLargo(junta('sufijosC')); P.declina = P.sufV.length + P.sufC.length > 0;
  P.colas = junta('colas');
  P.rePart = new RegExp('^' + part + '$');
  P.reSep = new RegExp('\\s+(?:' + sep.concat(sep.map(function(x){ return x.toUpperCase(); })).join('|') + ')\\s+', 'g');
  var NOINI = junta('noInicial'), INI = NOINI.length ? '(?:(?!N\\.\\s?I\\.|D\\.|' + NOINI.join('|') + ')[\\p{Lu}]\\.\\s?){0,3}' : AN_INI;
  P.rePerCue = new RegExp(AN_NOLETRA + alt('cues') + '\\s*(' + INI + seq + ')', 'gu');
  P.reSeq = new RegExp(AN_NOLETRA + seq, 'gu');
  var VIA = alt('vias');
  P.reDir = !junta('vias').length ? null : new RegExp('(?<![A-Za-zÁ-ÿ])' + VIA + '\\s+[A-ZÁÉÍÓÚÑa-záéíóúñ0-9][^,;:\\n()]{1,55}?,?\\s*(?:n[º°o]\\.?\\s*)?\\d{1,4}(?:[-–/]\\d{1,4}(?!\\d))?\\s?[A-Za-z]?(?![\\dA-Za-z])'
  + '(?:,?\\s*(?:(?:(?:' + junta('sufijosDir').join('|') + ')(?![A-Za-zÁ-ÿ])|\\d{1,2}\\s?[º°ª]\\s?[A-Za-z]?(?![A-Za-zÁ-ÿ])|[A-Z](?![A-Za-zÁ-ÿ\'’]))\\.?\\s*){1,3})?'
  + '(?:,?\\s*(?:C\\.?P\\.?\\s*)?(?:0[1-9]|[1-4]\\d|5[0-2])\\d{3}(?!\\d))?', 'g');
  var CUE_REF = alt('refs');
  var POS = junta('pospuestos');
  P.rePos = POS.length ? new RegExp(AN_NOLETRA + '(' + AN_TOK + '(?:\\s+(?:' + part + '\\s+){0,3}' + AN_TOK + '){0,6}?)\\s+(?:' + POS.join('|') + ')(?![' + AN_LET + '])', 'gu') : null;
  var VP = junta('viasPos');
  P.reDirPos = VP.length ? new RegExp(AN_NOLETRA + '(?:' + AN_TOK + '\\s+){1,4}?(?:' + VP.join('|') + '),?\\s*\\d{1,4}(?![\\dA-Za-z])'
    + '(?:,?\\s*(?:(?:' + junta('sufijosDir').join('|') + ')(?![A-Za-zÁ-ÿ])\\.?\\s*){1,3})?(?:,?\\s*(?:0[1-9]|[1-4]\\d|5[0-2])\\d{3}(?!\\d))?', 'gu') : null;
  P.reRef = new RegExp('(?<![A-Za-zÁ-ÿ])' + CUE_REF + '[\\s:.\\-–]*(?:n\\.?[º°o]\\.?|n[úu]m\\.?|n[úu]mero)?[\\s:.\\-–]*((?=[A-Za-z0-9./\\-_]*\\d)[A-Za-z0-9][A-Za-z0-9./\\-_]{1,30})', 'g');
  var LEGAL = alt('formas');
  var CONS = ['de', 'del', 'la', 'las', 'los', 'y', 'e', 'i', 'da', 'das', 'do', 'dos'].concat(junta('conectores').filter(function(x){ return x.length > 1 || x === '&'; }).map(function(x){ return x === '&' ? '&' : anEsc(x); }));
  CONS = CONS.filter(function(x, i){ return CONS.indexOf(x) === i; });
  var ESTRICTA = ps.some(function(p){ return p.empStrict; }), NOFORMA = ESTRICTA ? '(?!(?:' + LEGAL + ')(?![' + AN_LET + '0-9]))' : '';
  P.reEmp = new RegExp('(?<![' + AN_LET + '0-9])(' + AN_WORD + '(?:\\s+(?:(?:' + CONS.join('|') + ')\\s+)?' + NOFORMA + AN_WORD + '){0,6})\\s*,?\\s*(' + LEGAL + ')(?![' + AN_LET + '0-9])', 'gu');
  P.reNss = !junta('nss').length ? null : new RegExp(alt('nss') + '[^\\d\\n]{0,25}?((?:\\d{2}[\\s\\/-]?\\d{8}[\\s\\/-]?\\d{2})|(?:\\d{3,7}))(?!\\d)', 'g');
  P.firma = new RegExp('(' + junta('firma').join('|') + ')', 'i');
  /* ANO-005: rótulos de persona, nombres en minúsculas, abreviaturas y domicilios con vía en minúscula */
  var palabras = function(campo){ var v = {}; ps.forEach(function(p){ (p[campo] || '').split(/\s+/).forEach(function(k){ if (k) v[k] = 1; }); }); return v; };
  var TERM = junta('terminaciones'); P.reNoApellido = TERM.length ? new RegExp('(?:' + TERM.join('|') + ')$', 'iu') : null;
  P.nopersona = palabras('nopersona'); P.finMin = palabras('finMin');
  var ROL = junta('roles');
  P.reRol = ROL.length ? new RegExp(AN_NOLETRA + '(?:' + ROL.join('|') + ')(?:\\s+(?:' + junta('copulas').join('|') + ')\\s+|\\s*:\\s*|\\s*,\\s+)(' + seq + ')', 'gu') : null;
  var TMIN = '[\\p{Ll}][\\p{Ll}\\p{M}\'’·\\-]+', CM = junta('cuesMin');
  P.reMin = CM.length ? new RegExp(AN_NOLETRA + '(?:' + CM.join('|') + ')[ \\t]*(' + TMIN + '(?:[ \\t]+' + TMIN + '){0,7})', 'gu') : null;
  P.reEnum = junta('enumera').length ? new RegExp('(?:^|[^\\p{L}])(?:' + junta('enumera').join('|') + ')\\s*$', 'iu') : null;
  var VM = junta('viasMin');
  P.reDirMin = VM.length ? new RegExp('(?<![' + AN_LET + '])(?:' + VM.join('|') + ')(?![' + AN_LET + '])[ \\t]*([^,;:\\n()\\[\\]]{1,45}?),?[ \\t]*((?:(?:n\\.?[º°o]\\.?|n[úu]m\\.?|n[úu]mero)[ \\t]*)?)(?:\\d{1,4}(?!\\d)(?:[ \\t]?[A-Za-z](?![' + AN_LET + ']))?|s\\/n(?![' + AN_LET + ']))'
    + '((?:,?[ \\t]*(?:(?:' + junta('sufijosDir').join('|') + '|\\d{1,2}[ \\t]?[º°ª](?:[ \\t]?[A-Za-z](?![' + AN_LET + ']))?|[A-Z](?![' + AN_LET + '0-9\\/\'’]))\\.?(?![' + AN_LET + '])(?:[ \\t]*\\d{1,3}(?!\\d))?[ \\t]*){0,3}))'
    + '(,?[ \\t]*(?:C\\.?P\\.?[ \\t]*)?(?:0[1-9]|[1-4]\\d|5[0-2])\\d{3}(?!\\d))?', 'giu') : null;
  var DN = junta('dirNum'); P.reDirNum = DN.length ? new RegExp('(?<![\\p{L}\\p{M}\\d])(?:' + DN.join('|') + ')', 'giu') : null;
  var POSE = junta('posesivo'); P.rePose = POSE.length ? new RegExp('(?:' + POSE.join('|') + ')$', 'iu') : null;
  P.reCtxDir = junta('ctxDir').length ? new RegExp('(?:' + junta('ctxDir').join('|') + ')[\\s:]*(?:(?:la|el)\\s+)?$', 'iu') : null;
  /* ANO-006: integridad de domicilios y campos separados de nombre y apellidos */
  P.reUnidad = new RegExp('^[ \\t]*(?:(?:' + junta('unidades').join('|') + ')(?![' + AN_LET + '])|[€%$])', 'iu');
  P.noDir = palabras('noDir');
  P.comunNombre = palabras('comunNombre');
  P.reDirSin = junta('ctxDir').length && junta('vias').concat(junta('viasMin')).length ? new RegExp('(?:' + junta('ctxDir').join('|') + ')[ \\t]*:?[ \\t]*(?:(?:la|el)[ \\t]+)?((?:' + junta('vias').concat(junta('viasMin')).join('|') + ')[ \\t]+(?:(?:dera|deth|der|des|de|del|da|do|d[\'’]|la|las|los|el)[ \\t]*){0,3}\\p{Lu}[\\p{L}\\p{M}\'’·\\-]*(?:[ \\t]+(?:(?:dera|deth|der|des|de|del|da|do|la|las|los|el|y|i|e)[ \\t]+){0,2}\\p{Lu}[\\p{L}\\p{M}\'’·\\-]*){0,5})', 'giu') : null;
  var campos = function(k){ var r = []; ps.forEach(function(p){ if (p.campos && p.campos[k]) r.push(p.campos[k]); }); return r; };
  var CN = campos('nombre'), CA = campos('apellido'), CC = campos('completo');
  var TODOS = CC.concat(CA, CN);
  P.reCampo = TODOS.length ? new RegExp('(?<![' + AN_LET + '0-9])(?:(' + CC.join('|') + ')|(' + CA.join('|') + ')|(' + CN.join('|') + '))[ \\t]*:[ \\t]*', 'giu') : null;
  P.reCampoSolo = TODOS.length ? new RegExp('^\\s*(?:(' + CC.join('|') + ')|(' + CA.join('|') + ')|(' + CN.join('|') + '))\\s*:?\\s*$', 'iu') : null;
  P.reCampoDentro = TODOS.length ? new RegExp('(?<![' + AN_LET + '])(?:' + TODOS.join('|') + ')[ \\t]*:', 'iu') : null;
  AN_CACHE[id] = P;
  return P;
}

function anTrimSeq(seq, P){
  var toks = seq.split(/\s+/);
  while (toks.length && P.rePart.test(toks[toks.length - 1])) toks.pop();
  while (toks.length && P.stop.indexOf(anNorm(toks[0])) >= 0) toks.shift();
  return toks.join(' ');
}
/* Recorta, sobre el propio texto, una secuencia en mayúsculas a AN_MAX_MAYUS palabras de nombre */
function anAcota(seq, P){
  if (seq !== seq.toUpperCase()) return seq;
  var re = /\S+/g, m, n = 0;
  while ((m = re.exec(seq))) if (!P.rePart.test(m[0]) && ++n === AN_MAX_MAYUS) return seq.slice(0, m.index + m[0].length);
  return seq;
}
function anEsNombre(tok, P){
  if (P.nombres.hasOwnProperty(anNorm(tok).toLowerCase().split('-')[0])) return true;
  if (!P.declina) return false;
  var r = anRaiz(tok, P);
  return r > 0 && P.nombres.hasOwnProperty(anNorm(tok.slice(0, r)).toLowerCase());
}
/* Longitud de la raíz de una forma declinada, o 0. Solo se separa el sufijo si la raíz es conocida (nombre,
   apellido de la lista o palabra ya detectada en el documento) y la palabra completa no lo es: ante la duda no se corta. */
function anRaiz(tok, P, extra){
  if (!P.declina) return 0;
  var sabe = function(w){ var k = anNorm(w).toLowerCase(); return P.nombres.hasOwnProperty(k) || P.raices.hasOwnProperty(k) || !!(extra && extra.hasOwnProperty(k)); };
  var base = anNorm(tok).toLowerCase();
  if (P.nombres.hasOwnProperty(base) || P.raices.hasOwnProperty(base)) return 0;
  var low = tok.toLowerCase(), listas = [[P.sufV, true], [P.sufC, false]];
  for (var i = 0; i < 2; i++) for (var j = 0; j < listas[i][0].length; j++){
    var s = listas[i][0][j], n = tok.length - s.length;
    if (n < 3 || low.slice(n) !== s) continue;
    if (/[aeiou]$/.test(anNorm(tok.slice(0, n)).toLowerCase()) !== listas[i][1]) continue;
    if (sabe(tok.slice(0, n))) return n;
  }
  return 0;
}
/* Recorta las personas detectadas: quita el sufijo de declinación y el tratamiento con mayúscula, y separa dos
   personas contiguas cuando la primera lleva sufijo y sigue un nombre de pila */
function anDeclina(text, x, P, extra){
  var re = /\S+/g, m, toks = [], res = [], ini = 0, i;
  var t = text.slice(x.s, x.e);
  while ((m = re.exec(t))) toks.push({t: m[0], s: m.index});
  while (toks.length && (P.rePart.test(toks[toks.length - 1].t) || P.colas.indexOf(anNorm(toks[toks.length - 1].t)) >= 0)) toks.pop();
  var mete = function(a, b){ var s = x.s + toks[a].s, e = x.s + b; res.push({s: s, e: e, cat: 'persona', val: anNorm(text.slice(s, e))}); };
  for (i = 0; i < toks.length; i++){
    var r = anRaiz(toks[i].t, P, extra), ultimo = i === toks.length - 1;
    if (ultimo) mete(ini, toks[i].s + (r || toks[i].t.length));
    else if (r && anEsNombre(toks[i + 1].t, P)){ mete(ini, toks[i].s + r); ini = i + 1; }
  }
  return res;
}
/* Parte una secuencia en tramos [inicio, texto] cuando une a dos personas */
function anPartir(seq, P){
  var re = new RegExp(P.reSep.source, 'g'), m, ult = 0, res = [];
  var llenas = function(t){ return t.split(/\s+/).filter(function(w){ return w && !P.rePart.test(w); }).length; };
  while ((m = re.exec(seq))){
    var a = seq.slice(ult, m.index), b = seq.slice(m.index + m[0].length);
    /* «Pedro y Luis Martín Rey»: un nombre de pila solo seguido de otro nombre completo son dos personas */
    var solo = llenas(a) === 1 && anEsNombre(a.trim(), P);
    if (solo && b.split(/\s+/).some(function(w){ var k = anNorm(w); return !P.rePart.test(w) && [P.noper, P.lugar, P.rol, P.corte, P.stop].some(function(l){ return l.indexOf(k) >= 0; }); })) solo = false;
    if ((llenas(a) >= 2 || solo) && llenas(b) >= 2 && anEsNombre(b.split(/\s+/)[0], P)){ res.push([ult, a, solo]); ult = m.index + m[0].length; }
  }
  res.push([ult, seq.slice(ult)]);
  return res;
}

/* Corta una secuencia en los verbos y rótulos que no forman parte de un nombre. Devuelve tramos [inicio, texto] */
function anCortes(seq, P){
  var re = /\S+/g, m, ult = 0, n = 0, res = [];
  while ((m = re.exec(seq))){
    if (n && P.corte.indexOf(anNorm(m[0]).replace(/\.$/, '')) >= 0){
      res.push([ult, seq.slice(ult, m.index).replace(/\s+$/, ''), true]); ult = m.index + m[0].length; n = 0;
      while (/\s/.test(seq.charAt(ult))) ult++;
      re.lastIndex = ult;
    } else n++;
  }
  if (ult < seq.length) res.push([ult, seq.slice(ult)]);
  return res;
}

/* Vista de detección: sin guiones invisibles y con las palabras partidas a final de línea recompuestas.
   Solo une a través de un único salto de línea precedido de guion. map[i] = posición en el original. */
function anVista(text){
  var re = /[\u00AD\u200B-\u200D\u2060\uFEFF]|(?<=\p{L}\p{M}*)[-‐‑][^\S\n]*\n[^\S\n]*(?=\p{Ll})|(?<=\p{L}\p{M}*[-‐‑])[^\S\n]*\n[^\S\n]*(?=\p{Lu})/gu;
  var m, t = '', map = [], ult = 0, i;
  while ((m = re.exec(text))){
    for (i = ult; i < m.index; i++) map.push(i);
    t += text.slice(ult, m.index); ult = m.index + m[0].length;
  }
  if (!ult && t === '') return {t: text, map: null};
  for (i = ult; i < text.length; i++) map.push(i);
  return {t: t + text.slice(ult), map: map};
}

/* Posición (en caracteres) donde empieza un nombre sin tratamiento dentro de la secuencia, o -1.
   El nombre de pila no tiene por qué ser la primera palabra («Ayer Juan Pérez»). */
function anInicioNombre(seq, P, minimo){
  var re = /\S+/g, m, toks = [];
  while ((m = re.exec(seq))) toks.push({t: m[0], s: m.index});
  for (var i = 0; i < toks.length; i++){
    if (P.rePart.test(toks[i].t) || !anEsNombre(toks[i].t, P)) continue;
    if (toks.length - i < (minimo || 2)) return -1;
    if (toks[i + 1] && P.noper.indexOf(anNorm(toks[i + 1].t)) >= 0) return -1;
    for (var j = 0; j < i; j++) if (P.lugar.indexOf(anNorm(toks[j].t)) >= 0) return -1;
    return toks[i].s;
  }
  return -1;
}

/* Palabra que impide tratar una secuencia como nombre de persona (organismos, cargos, condiciones) */
function anNoPersona(w, P){
  var k = anNorm(w);
  return !!P.nopersona[k] || [P.noper, P.lugar, P.stop, P.rol].some(function(l){ return l.indexOf(k) >= 0; });
}
/* Candidatos de revisión: palabras con mayúscula que siguen visibles justo después de una persona ocultada,
   separadas de ella por un verbo, un rótulo o un identificador. Nunca se sustituyen solas. */
function anVecinos(txt, P){
  var res = [], m;
  var re = /\[(?:PERSONA|APELLIDO)_\d+\]((?:[ \t,;:]+(?:\[(?:NIF|ID)_\d+\]|[\p{L}.]+(?=[ \t,;:]+)))*?)[ \t,;:]+((?:\p{Lu}\p{Ll}[\p{L}\p{M}'’·\-]*)(?:[ \t]+(?:(?:de|del|la)[ \t]+)?\p{Lu}\p{Ll}[\p{L}\p{M}'’·\-]*){0,3})/gu;
  while ((m = re.exec(txt))){
    var hueco = m[1].split(/[ \t,;:]+/).filter(Boolean);
    if (!hueco.length || hueco.length > 4) continue;
    if (!hueco.some(function(w){ return /^\[/.test(w) || P.corte.indexOf(anNorm(w).replace(/\.$/, '')) >= 0; })) continue;
    var ws = m[2].split(/\s+/);
    while (ws.length && (P.rePart.test(ws[0]) || anNoPersona(ws[0], P) || P.corte.indexOf(anNorm(ws[0])) >= 0)) ws.shift();
    if (!ws.length || ws.some(function(w){ return !P.rePart.test(w) && anNoPersona(w, P); })) continue;
    res.push({cat: 'persona', orig: ws.join(' ')});
  }
  return res;
}
/* Un domicilio no puede arrastrar importes, cantidades ni frases. Devuelve el tramo admisible de [s, e) o null */
function anDirAcota(text, s, e, P){
  for (var v = 0; v < 4; v++){
    var t = text.slice(s, e).replace(/[\s,.;]+$/, ''); e = s + t.length;
    var tras = text.slice(e, e + 24), cifra = /\d$/.test(t);
    if (!(cifra && (/^[.,]\d/.test(tras) || P.reUnidad.test(tras)))) break;
    var corte = t.search(/,[^,]*$/);
    if (corte < 0 || !/\d/.test(t.slice(0, corte))) return null;
    e = s + corte;
  }
  var d = text.slice(s, e), mayus = d === d.toUpperCase();
  /* fin de frase dentro del tramo («calle Mayor. Importe 300») */
  var re = /([\p{L}\p{M}]{3,})\.[ \t]+(?=\p{Lu})/gu, m;
  while ((m = re.exec(d))) if (!/^(?:sta|sto|dra|ntra|ntro|sra|mtro|gral|avda|prof|cdte|fco|urb|pza|ctra|izda|izq|dcha|esc|pta|blq|num|núm)$/i.test(m[1])) return null;
  var ws = d.split(/[\s,;]+/).slice(1);
  for (var i = 0; i < ws.length; i++){
    var w = ws[i].replace(/[.:]+$/, '');
    if (P.noDir[anNorm(w)] && (mayus || w === w.toLowerCase())) return null;
  }
  return [s, e];
}
/* Valor de un campo rotulado («Apellidos: …»): tramo [inicio, longitud] admisible como nombre, o null */
function anValorCampo(v, P){
  var m = /^[^\n\r\t,;:|/()\[\]\d.]*/.exec(v), lim = m ? m[0] : '';
  if (v.charAt(lim.length) === ':') lim = lim.replace(/\S+\s*$/, '');
  var re = /\S+/g, w, n = 0, fin = 0, ini = -1;
  while ((w = re.exec(lim))){
    var k = anNorm(w[0]), part = P.rePart.test(w[0]) || P.rePart.test(w[0].toLowerCase());
    if (part){ if (!n) break; continue; }
    if (!/^[\p{L}\p{M}'’·\-]{2,}$/u.test(w[0]) || anNoPersona(w[0], P) || P.corte.indexOf(k) >= 0 || P.finMin[k]) break;
    if (P.reCampoSolo && P.reCampoSolo.test(w[0])) break;
    if (ini < 0) ini = w.index;
    fin = w.index + w[0].length; if (++n === 4) break;
  }
  return n ? [ini, fin - ini] : null;
}
function anDetect(text, opt){
  opt = opt || {};
  var vista = anVista(text);
  if (vista.map) return anDetectPlano(vista.t, opt).map(function(x){ x.s = vista.map[x.s]; x.e = vista.map[x.e - 1] + 1; return x; });
  return anDetectPlano(text, opt);
}
function anDetectPlano(text, opt){
  var P = anPerfil(opt.perfil);
  var out = [], m, re, on = function(c){ return !opt.cats || opt.cats[c] !== false; };
  function duda(s, e, cat){ if (opt.cand) opt.cand.push({s: s, e: e, cat: cat, orig: text.slice(s, e)}); }
  function add(s, e, cat, val){
    if (cat === 'persona' && P.rePose){ var pm = P.rePose.exec(text.slice(s, e)); if (pm && e - s > pm[0].length + 1){ e -= pm[0].length; if (val !== undefined) val = anNorm(text.slice(s, e)); } }
    out.push({s: s, e: e, cat: cat, val: val === undefined ? text.slice(s, e) : val});
  }
  if (on('csv')){
    re = new RegExp(AN_CODIGO.source, 'g');
    while ((m = re.exec(text))) add(m.index, m.index + m[0].length, 'csv');
  }
  if (on('iban')){
    re = /(?<![A-Za-z0-9])[A-Z]{2}\d{2}(?:[ \-]?[A-Za-z0-9]{4}){2,7}(?:[ \-]?[A-Za-z0-9]{1,3})?(?![A-Za-z0-9])/g;
    while ((m = re.exec(text))){
      var cand = m[0], ok = anIbanOk(cand);
      if (!ok){ var c2 = cand.replace(/[ \-]?[A-Za-z0-9]{1,3}$/, ''); if (c2 !== cand && anIbanOk(c2)){ cand = c2; ok = true; } }
      if (!ok && /^[A-Z]{2}\d{2}/.test(cand) && /\bIBAN\b[^\n\d]{0,14}$/i.test(text.slice(Math.max(0, m.index - 24), m.index))) ok = true; /* con rótulo IBAN se oculta aunque el dígito de control no valide */
      if (ok) add(m.index, m.index + cand.length, 'iban');
    }
    anTerritorio('ccc', text, add);
  }
  if (on('nif')){
    anTerritorio('nif', text, add);
    if (P.terr.length) anTerrExt(P.terr, 'nif', text, add);
  }
  if (on('ref')){
    re = new RegExp(P.reRef.source, 'g');
    while ((m = re.exec(text))){
      var id = m[1].replace(/[.,;:\-\/_]+$/, '');
      if (id.length < 3 || !/\d/.test(id)) continue;
      var st2 = m.index + m[0].lastIndexOf(m[1]);
      add(st2, st2 + id.length, 'ref', id);
    }
    anTerritorio('refcod', text, add);
  }
  if (on('otroid')){
    anTerritorio('catastro', text, add);
    if (P.terr.length) anTerrExt(P.terr, 'otroid', text, add);
    if (P.reNss){
      re = new RegExp(P.reNss.source, 'g');
      while ((m = re.exec(text))){ var st3 = m.index + m[0].lastIndexOf(m[1]); add(st3, st3 + m[1].length, 'otroid'); }
    }
  }
  if (on('email')){
    re = /[\p{L}\p{M}0-9._%+\-]+@[\p{L}\p{M}0-9.\-]+\.[\p{L}\p{M}]{2,}/gu;
    while ((m = re.exec(text))) add(m.index, m.index + m[0].length, 'email', m[0].toLowerCase());
  }
  if (on('tel')){
    anTerritorio('tel', text, add);
    if (P.terr.length) anTerrExt(P.terr, 'tel', text, add);
  }
  if (on('matricula')){
    anTerritorio('matricula', text, add);
    if (P.terr.length) anTerrExt(P.terr, 'matricula', text, add);
  }
  if (on('dir') && P.reDir){
    re = new RegExp(P.reDir.source, 'g');
    while ((m = re.exec(text))){
      var r1 = anDirAcota(text, m.index, m.index + m[0].length, P);
      if (r1) add(r1[0], r1[1], 'dir', text.slice(r1[0], r1[1]).replace(/\s+/g, ' ').trim().toUpperCase());
      else re.lastIndex = m.index + 1;
    }
  }
  if (on('dir') && P.reDirNum){
    re = new RegExp(P.reDirNum.source, 'giu');
    while ((m = re.exec(text))){
      var rn = anDirAcota(text, m.index, m.index + m[0].length, P);
      if (rn) add(rn[0], rn[1], 'dir', text.slice(rn[0], rn[1]).replace(/\s+/g, ' ').trim().toUpperCase());
      else re.lastIndex = m.index + 1;
    }
  }
  if (on('dir') && P.reDirPos){
    re = new RegExp(P.reDirPos.source, 'gu');
    while ((m = re.exec(text))){
      var r2 = anDirAcota(text, m.index, m.index + m[0].length, P);
      if (r2) add(r2[0], r2[1], 'dir', text.slice(r2[0], r2[1]).replace(/\s+/g, ' ').toUpperCase());
    }
  }
  if (on('dir') && P.reDirMin){
    re = new RegExp(P.reDirMin.source, 'giu');
    while ((m = re.exec(text))){
      var ctx = P.reCtxDir && P.reCtxDir.test(text.slice(Math.max(0, m.index - 40), m.index));
      var propio = /^(?:(?:de|del|d['’]|la|las|los|el)[ \t]*)*[\p{Lu}\d]/u.test(m[1]), fuerte = !!(m[2] || (m[3] && /[\p{L}º°ª]/u.test(m[3])) || m[4]);
      var d1 = m[0].replace(/[\s,.]+$/, '').replace(/(?:[\s,]+[a-zy])+$/, '').replace(/[\s,.]+$/, '');
      var r3 = anDirAcota(text, m.index, m.index + d1.length, P);
      if (!r3){ re.lastIndex = m.index + 1; continue; }
      d1 = text.slice(r3[0], r3[1]);
      /* no desplaza un domicilio ya detectado: solo lo amplía si empieza en el mismo punto */
      var ini = m.index, fin1 = ini + d1.length;
      var choca = out.some(function(x){ return x.cat === 'dir' && x.s < fin1 && x.e > ini && !(x.s === ini && x.e < fin1); });
      if (ctx || (propio && fuerte)){ if (!choca) add(ini, fin1, 'dir', d1.replace(/\s+/g, ' ').toUpperCase()); }
      else if (propio && /^[cap]\/|^calle|^avda|^avenida/iu.test(m[0])) duda(m.index, m.index + d1.length, 'dir');
      if (!ctx && !(propio && fuerte)) re.lastIndex = m.index + 1;
    }
  }
  /* domicilio rotulado sin número: se oculta la vía y su nombre */
  if (on('dir') && P.reDirSin){
    re = new RegExp(P.reDirSin.source, 'giu');
    while ((m = re.exec(text))){
      var vs = m.index + m[0].length - m[1].length, trozos2 = m[1].split(/[ \t]+/), k5 = 1;
      /* el nombre propio de la vía empieza en mayúscula y termina antes de la primera palabra ajena */
      while (k5 < trozos2.length && (/^\p{Lu}/u.test(trozos2[k5]) || /^(?:dera|deth|der|des|de|del|da|do|la|las|los|el|y|i|e)$/.test(trozos2[k5])) && !P.noDir[anNorm(trozos2[k5])]) k5++;
      while (k5 > 1 && !/^\p{Lu}/u.test(trozos2[k5 - 1])) k5--;
      if (k5 < 2) continue;
      var lv = new RegExp('^' + trozos2.slice(0, k5).map(anEsc).join('[ \\t]+')).exec(m[1]);
      if (out.some(function(x){ return x.cat === 'dir' && x.s < vs + lv[0].length && x.e > vs; })) continue;
      add(vs, vs + lv[0].length, 'dir', lv[0].replace(/\s+/g, ' ').toUpperCase());
    }
  }
  if (on('empresa')){
    re = new RegExp(P.reEmp.source, 'gu');
    while ((m = re.exec(text))){
      var name = anTrimSeq(m[1], P);
      if (!name) continue;
      var skip = m[1].length - m[1].replace(/^\s+/, '').length, startAt = m.index + m[0].indexOf(name, 0);
      var pegada = m[0].slice(m[1].length).indexOf(m[2]) === 0 && m[2].indexOf('.') < 0;
      if (pegada){
        var fin = m.index + m[0].length, pal = text.slice(Math.max(0, fin - 80), fin).match(/[\p{L}\p{M}·'’\-]+$/u), w = pal ? anNorm(pal[0]) : '';
        /* palabra corriente («LA EMPRESA», «MESA DE…»): se descarta solo si no arrastra otras palabras delante */
        if (P.palForma.indexOf(w) >= 0){
          var pr = name.split(/\s+/);
          if ((pr.length === 1 && /^[\p{Lu}]+$/u.test(pr[0])) || (pr.length > 1 && P.stop.indexOf(anNorm(pr[pr.length - 2])) >= 0 && anNorm(pr[pr.length - 3] || '') !== 'DE')) continue;
        }
        if (P.apForma.indexOf(w) >= 0){                          /* apellido conocido: se oculta como persona */
          if (on('persona')){
            var desde = fin - pal[0].length, cola = new RegExp('^' + P.reSeq.source.slice(AN_NOLETRA.length), 'u').exec(text.slice(desde));
            var ap = anCortes(cola[0], P)[0][1].split(/\s+/);
            while (ap.length && P.rePart.test(ap[ap.length - 1])) ap.pop();
            var loc2 = new RegExp('^' + ap.map(anEsc).join('\\s+')).exec(text.slice(desde));
            /* incluye también lo que precede («J. DE LA ROSA») */
            var hasta = loc2 ? desde + loc2[0].length : fin;
            anPartir(text.slice(startAt, hasta), P).forEach(function(q){
              add(startAt + q[0], startAt + q[0] + q[1].length, 'persona', anNorm(q[1])); out[out.length - 1].forma = true;
            });
            add(startAt, fin, 'persona', anNorm(text.slice(startAt, fin))); out[out.length - 1].forma = true;
          }
          continue;
        }
      }
      add(startAt, m.index + m[0].length, 'empresa', anNorm(name));
      if (pegada) out[out.length - 1].pegada = true;
    }
  }
  if (on('persona')){
    re = new RegExp(P.rePerCue.source, 'gu');
    while ((m = re.exec(text))){
      var seq = anTrimSeq(m[1], P);
      if (!seq || P.noper.indexOf(anNorm(seq.split(' ')[0])) >= 0) continue;
      if (/^se[ñn]or/i.test(m[0]) && P.rol.indexOf(anNorm(seq.split(' ')[0])) >= 0) continue;
      var st = m.index + m[0].lastIndexOf(m[1]);
      /* anTrimSeq normaliza los espacios: se localiza el tramo en el original admitiendo cualquier blanco */
      var loc = new RegExp(seq.split(' ').map(anEsc).join('\\s+')).exec(m[1]);
      if (!loc) continue;
      anPartir(anCortes(loc[0], P)[0][1], P).forEach(function(p){
        var q = anAcota(p[1], P), a0 = st + loc.index + p[0];
        add(a0, a0 + q.length, 'persona', anNorm(q));
      });
    }
    re = new RegExp(P.reSeq.source, 'gu');
    while ((m = re.exec(text))){
      var trozos = [];
      anPartir(m[0], P).forEach(function(p){ if (p[2]) { trozos.push([p[0], p[1], true]); return; } var cs = anCortes(p[1], P); cs.forEach(function(c){ trozos.push([p[0] + c[0], c[1], c[2] || cs.length > 1]); }); });
      trozos.forEach(function(p){
        /* si se ha cortado por un verbo o rótulo, un nombre de pila aislado se sigue ocultando */
        var minimo = p[2] ? 1 : 2, ini = anInicioNombre(p[1], P, minimo);
        if (ini < 0) return;
        var nom = anAcota(p[1].slice(ini), P).split(/\s+/);
        while (nom.length && P.rePart.test(nom[nom.length - 1])) nom.pop();
        if (nom.length < minimo) return;
        var tramo = new RegExp(nom.map(anEsc).join('\\s+')).exec(p[1].slice(ini)), a = m.index + p[0] + ini + tramo.index;
        /* topónimo conocido, o «Ayuntamiento de X de Y» sin más apellidos: no es una persona */
        if (P.toponimos.indexOf(anNorm(tramo[0])) >= 0 || (/^\S+\s+(?:de|del|DE|DEL)\s+(?:(?:la|las|los|LA|LAS|LOS)\s+)?\S+$/.test(tramo[0]) && P.reEnt.test(text.slice(Math.max(0, a - 40), a)))) return;
        add(a, a + tramo[0].length, 'persona', anNorm(tramo[0]));
      });
    }
    if (P.reDeb){
      re = new RegExp(P.reDeb.source, 'gu');
      while ((m = re.exec(text))){
        var s0 = m.index + m[0].length - m[1].length, t0 = anCortes(m[1], P)[0][1], w0 = t0.split(/\s+/);
        while (w0.length && P.rePart.test(w0[w0.length - 1])) w0.pop();
        if (!w0.length || P.sinDebil.indexOf(anNorm(w0[0])) >= 0 || P.lugar.indexOf(anNorm(w0[0])) >= 0) continue;
        if (!anEsNombre(w0[0], P)){
          /* abreviatura «d.» ante un nombre fuera de la lista: se oculta si no es una enumeración y hay señal de persona
             (va dentro de una frase o le sigue un verbo de persona); si no, queda como candidato para revisar */
          if (!/^[^\p{L}]?d\./u.test(m[0])) continue;
          var antes = text.slice(Math.max(0, m.index - 40), m.index), llenos = w0.filter(function(w){ return !P.rePart.test(w); });
          if (llenos.length < 2 || (P.reEnum && P.reEnum.test(antes)) || llenos.some(function(w){ return anNoPersona(w, P); })) continue;
          var tras = text.slice(s0 + m[1].indexOf(w0[w0.length - 1]) + w0[w0.length - 1].length).match(/^[\s,]*([\p{L}·]+)/u);
          var dentro = /\p{L}[,;]?[ \t]+$/u.test(text.slice(Math.max(0, m.index - 20), m.index));
          var verbo = tras && P.corte.indexOf(anNorm(tras[1])) >= 0;
          if (!dentro && !verbo){ duda(s0, s0 + w0.join(' ').length, 'persona'); continue; }
        }
        var l0 = new RegExp(w0.map(anEsc).join('\\s+')).exec(m[1]);
        anPartir(l0[0], P).forEach(function(p){ var q = anAcota(p[1], P); add(s0 + l0.index + p[0], s0 + l0.index + p[0] + q.length, 'persona', anNorm(q)); });
      }
    }
  }
  if (on('persona') && P.reRol){
    re = new RegExp(P.reRol.source, 'gu');
    while ((m = re.exec(text))){
      var sr = anTrimSeq(m[1], P);
      if (!sr) continue;
      var lr = new RegExp(sr.split(' ').map(anEsc).join('\\s+')).exec(m[1]);
      if (!lr || /\n/.test(lr[0])) continue;
      var a2 = m.index + m[0].length - m[1].length + lr.index, tr = anCortes(lr[0], P)[0][1].split(/\s+/);
      while (tr.length && P.rePart.test(tr[tr.length - 1])) tr.pop();
      var ll = tr.filter(function(w){ return !P.rePart.test(w); });
      if (!ll.length || ll.some(function(w){ return anNoPersona(w, P); })) continue;
      var lz = new RegExp(tr.map(anEsc).join('\\s+')).exec(lr[0]);
      if (ll.length < 2 || ll.length > 5){ if (ll.length === 1) duda(a2, a2 + lz[0].length, 'persona'); continue; }
      /* certeza: nombre de pila conocido, o ninguna palabra con terminación propia del vocabulario administrativo */
      if (!anEsNombre(ll[0], P) && ll.some(function(w){ return P.reNoApellido && P.reNoApellido.test(w); })){ duda(a2, a2 + lz[0].length, 'persona'); continue; }
      anPartir(lz[0], P).forEach(function(p){ add(a2 + p[0], a2 + p[0] + p[1].length, 'persona', anNorm(p[1])); });
    }
  }
  if (on('persona') && P.reMin){
    re = new RegExp(P.reMin.source, 'gu');
    while ((m = re.exec(text))){
      var s3 = m.index + m[0].length - m[1].length;
      /* «el don de gentes»: no es un tratamiento */
      if (/^don/i.test(m[0]) && P.reDet.test(text.slice(Math.max(0, m.index - 12), m.index))) continue;
      if (P.reEnum && P.reEnum.test(text.slice(Math.max(0, m.index - 40), m.index))) continue;
      var ws = m[1].split(/\s+/), toma = [], ap2 = 0, k2;
      for (k2 = 0; k2 < ws.length; k2++){
        var kk = anNorm(ws[k2]);
        if (P.rePart.test(ws[k2])){ if (!toma.length) break; toma.push(ws[k2]); continue; }
        if (P.corte.indexOf(kk) >= 0 || P.finMin[kk] || P.stop.indexOf(kk) >= 0 || P.rol.indexOf(kk) >= 0) break;
        if (!anEsNombre(ws[k2], P) || ap2){ if (ap2 === (toma.length && anEsNombre(toma[0], P) ? 2 : 3)) break; ap2++; }
        toma.push(ws[k2]);
      }
      while (toma.length && P.rePart.test(toma[toma.length - 1])) toma.pop();
      if (!toma.length) continue;
      var lm = new RegExp(toma.map(anEsc).join('\\s+')).exec(m[1]), a3 = s3 + lm.index;
      if (anEsNombre(toma[0], P)) add(a3, a3 + lm[0].length, 'persona', anNorm(lm[0]));
      else if (toma.length >= 2) duda(a3, a3 + lm[0].length, 'persona');
    }
  }
  if (on('persona') && P.rePos){
    re = new RegExp(P.rePos.source, 'gu');
    while ((m = re.exec(text))){
      var pal2 = m[1].split(/\s+/), salta = 0;
      var vacia = function(w){ var k = anNorm(w); return P.stop.indexOf(k) >= 0 || P.rol.indexOf(k) >= 0 || P.noper.indexOf(k) >= 0 || P.rePart.test(w); };
      while (pal2.length && vacia(pal2[0])){ salta++; pal2.shift(); }
      if (!pal2.length) continue;
      var l2 = new RegExp(pal2.map(anEsc).join('\\s+') + '$').exec(m[1]);
      anPartir(l2[0], P).forEach(function(p){ var a1 = m.index + l2.index + p[0]; add(a1, a1 + p[1].length, 'persona', anNorm(p[1])); });
    }
  }
  if (on('persona') && P.reCampo){
    re = new RegExp(P.reCampo.source, 'giu');
    var hayApellido = !!opt.hayApellido, campos2 = [];
    while ((m = re.exec(text))){
      var desde2 = m.index + m[0].length, vc = anValorCampo(text.slice(desde2, desde2 + 90), P);
      if (m[2]) hayApellido = true;
      if (vc) campos2.push({s: desde2 + vc[0], e: desde2 + vc[0] + vc[1], nom: !!m[3]});
    }
    campos2.forEach(function(c){
      var v = text.slice(c.s, c.e), w1 = v.split(/\s+/)[0];
      /* un «Nombre:» suelto con una palabra desconocida puede no ser de persona: queda como candidato */
      if (c.nom && !hayApellido && !anEsNombre(w1, P)) duda(c.s, c.e, 'persona'); else add(c.s, c.e, 'persona', anNorm(v));
    });
    /* ningún nombre detectado puede incluir el rótulo del campo siguiente */
    out = out.filter(function(x){
      if (x.cat !== 'persona') return true;
      var t = text.slice(x.s, Math.min(text.length, x.e + 24)), h = P.reCampoDentro.exec(t);
      if (!h || h.index >= x.e - x.s) return true;
      var q = t.slice(0, h.index).replace(/[\s,;|/\-]+$/, '');
      if (q.length < 2) return false;
      x.e = x.s + q.length; x.val = anNorm(q); return true;
    });
  }
  if (P.declina){
    var otras = out.filter(function(x){ return x.cat !== 'persona'; });
    out.filter(function(x){ return x.cat === 'persona'; }).forEach(function(x){ anDeclina(text, x, P, opt.raices).forEach(function(y){ otras.push(y); }); });
    out = otras;
  }
  /* dos personas detectadas que se solapan sin contenerse: se añade el tramo conjunto, para que al
     resolver no quede visible la parte que solo cubría una de ellas */
  var pers = out.filter(function(x){ return x.cat === 'persona'; }).sort(function(a, b){ return (a.s - b.s) || (b.e - a.e); }), u = null;
  pers.forEach(function(x){
    if (u && x.s < u.e){
      if (x.e > u.e){ u = {s: u.s, e: x.e, cat: 'persona', val: anNorm(text.slice(u.s, x.e))}; out.push(u); }
    } else u = x;
  });
  out = out.filter(function(e){ return !(e.pegada && out.some(function(p){ return p.cat === 'persona' && p.s <= e.s && p.e >= e.e && !out.some(function(q){ return q !== e && (q.cat === 'empresa' || q.cat === 'dir') && q.s < p.e && q.e > p.s; }); })); });
  out.filter(function(x){ return x.cat === 'persona'; }).forEach(function(p){
    out.filter(function(q){ return (q.cat === 'empresa' || q.cat === 'dir') && q.s > p.s && q.s < p.e; }).forEach(function(q){
      var t = text.slice(p.s, q.s).replace(/[\s,]+$/, '');
      while (/\s+\S+$/.test(t) && P.rePart.test(t.match(/\S+$/)[0])) t = t.replace(/\s+\S+$/, '');
      if (t.length > 1) add(p.s, p.s + t.length, 'persona', anNorm(t));
    });
  });
  return out;
}

/* Términos para propagar: nombre completo, apellidos sueltos, empresa sin forma jurídica */
function anAliases(cat, key, perfil){
  var P = anPerfil(perfil);
  var al = [key];
  if (cat === 'persona'){
    var t = key.split(' ').slice(1).filter(function(w){ return w.length >= 4 && !P.rePart.test(w) && P.noper.indexOf(w) < 0; });
    t.forEach(function(w){ al.push(w); });
  }
  return al;
}
/* Para cada letra base, todas sus formas precompuestas latinas (c: ç č ć…) */
var AN_VAR = (function(){
  var v = {};
  [[0xC0, 0x24F], [0x1E00, 0x1EFF]].forEach(function(r){
    for (var cp = r[0]; cp <= r[1]; cp++){
      var ch = String.fromCharCode(cp), d = ch.normalize('NFD'), base = d.charAt(0).toLowerCase();
      if (d.length > 1 && /^[a-z]$/.test(base)) v[base] = (v[base] || '') + ch.toLowerCase();
    }
  });
  return v;
})();
function anTermRe(term, P){
  var cola = '';
  if (P && P.declina){
    var l = /[aeiou]$/.test(term.toLowerCase()) ? P.sufV : P.sufC;
    cola = '(?:' + l.join('|') + ')?';
  }
  var body = anEsc(term.toLowerCase())
    .replace(/[a-z]/g, function(c){ return '[' + c + (AN_VAR[c] || '') + ']\\p{M}*'; })
    .replace(/['’ʼ]/g, "['’ʼ]").replace(/ /g, '\\s+');
  return new RegExp('(?<![\\p{L}\\p{M}\\p{N}@])(?<![\\p{L}\\p{N}]\\.)' + body + (cola ? '(?=' + cola + '(?![\\p{L}\\p{M}\\p{N}@])(?!\\.[\\p{L}\\p{N}]))' : '(?![\\p{L}\\p{M}\\p{N}@])(?!\\.[\\p{L}\\p{N}])'), 'giu');
}

var AN_PRI = {csv: 1, iban: 2, nif: 3, ref: 0.9, otroid: 3.6, email: 4, tel: 5, matricula: 6, dir: 7, empresa: 8, persona: 9, manual: 0};
function anResolve(list){
  list = list.slice().sort(function(a, b){ return (AN_PRI[a.cat] - AN_PRI[b.cat]) || ((b.e - b.s) - (a.e - a.s)) || (a.s - b.s); });
  var acc = [];
  list.forEach(function(x){
    for (var i = 0; i < acc.length; i++) if (x.s < acc[i].e && x.e > acc[i].s) return;
    acc.push(x);
  });
  return acc.sort(function(a, b){ return a.s - b.s; });
}

/* Exposición para pruebas en Node */
if (typeof module !== 'undefined' && module.exports) module.exports = {anValorCampo: anValorCampo, anVecinos: anVecinos, anDetect: anDetect, anResolve: anResolve, anAliases: anAliases, anTermRe: anTermRe, anNorm: anNorm, AN_FIRMA: anPerfil('es').firma, anPerfil: anPerfil, anIbanOk: anIbanOk, anVista: anVista, anCortes: anCortes, anCifOk: anCifOk, anRaiz: anRaiz, AN_COMBINA: AN_COMBINA, AN_CATS: AN_CATS, AN_ORDER: AN_ORDER};
