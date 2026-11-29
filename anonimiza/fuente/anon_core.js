/* ANONIMIZA · © 2026 Manuel Barrera Anglada · SPDX-License-Identifier: EUPL-1.2 */
/* ---------- ANONIMIZA: detectores (sin DOM, probables en Node) ---------- */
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

/* Bloques de firma / verificación: se eliminan enteros */
var AN_FIRMA = /(c[oó]digo\s+(seguro\s+de\s+)?verificaci[oó]n|\bCSV\b\s*[:\-–]|\bBIDI\b|verificable\s+en|verificar\s+(la\s+)?(autenticidad|integridad)|firmado\s+(electr[oó]nica|digital)mente|firmado\s+por\b|firma\s+electr[oó]nica|documento\s+firmado|sellado\s+electr[oó]nicamente|sello\s+de\s+tiempo|huella\s+digital|fecha\s+y\s+hora\s+de\s+firma|puede\s+verificar|csv\s+de\s+verificaci)/i;
var AN_CODIGO = /(?<![A-Za-z0-9])(?=[A-Z0-9-]*\d)(?=[A-Z0-9-]*[A-Z])[A-Z0-9]{4,}(?:-[A-Z0-9]{3,}){2,}(?![A-Za-z0-9])/g;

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

var AN_VIA = '(?:C\\/|C\\.|Calle|Avda\\.?|Av\\.|Avenida|Plaza|Pza\\.?|Paseo|P\\.º|Camino|Ctra\\.?|Carretera|Urbanizaci[oó]n|Urb\\.|Pol[ií]gono|Barriada|Ronda|Traves[ií]a|Glorieta|Callej[oó]n|Pasaje|Bulevar|V[ií]a)';
var AN_RE_DIR = new RegExp('(?<![A-Za-zÁ-ÿ])' + AN_VIA + '\\s+[A-ZÁÉÍÓÚÑa-záéíóúñ0-9][^,;:\\n()]{1,55}?,?\\s*(?:n[º°o]\\.?\\s*)?\\d{1,4}\\s?[A-Za-z]?(?![\\dA-Za-z])'
  + '(?:,?\\s*(?:(?:piso|planta|esc(?:alera)?\\.?|portal|puerta|pta\\.?|bloque|bajo|bj|local|izq(?:uierda)?\\.?|dcha\\.?|derecha|\\d{1,2}\\s?[º°ª]\\s?[A-Za-z]?|[A-Z](?![A-Za-zÁ-ÿ]))\\.?\\s*){1,3})?'
  + '(?:,?\\s*(?:C\\.?P\\.?\\s*)?(?:0[1-9]|[1-4]\\d|5[0-2])\\d{3}(?!\\d))?', 'g');

var AN_CUE_REF = '(?:[Ee]xpediente|[Ee]xpte\\.?|[Ee]xp\\.|[Rr]eferencia|[Rr]ef\\.|[Rr]egistro(?:\\s+de)?(?:\\s+(?:[Ee]ntrada|[Ss]alida))?|R\\.?\\s?[ES]\\.|[Nn][º°o]\\.?\\s*(?:de\\s+)?(?:registro|entrada|salida|expediente|asiento|oficio|protocolo)|[Aa]siento|[Oo]ficio|[Ee]ntrada|[Ss]alida|[Pp]rotocolo|[Nn][úu]mero\\s+de\\s+(?:expediente|registro|entrada|salida|asiento|oficio|protocolo|resoluci[oó]n|decreto)|(?<!Real\\s)(?<!Legislativo\\s)(?:Decreto|Resoluci[oó]n)\\s+(?:n[º°o]\\.?|n[úu]m\\.?|n[úu]mero))';
var AN_RE_REF = new RegExp('(?<![A-Za-zÁ-ÿ])' + AN_CUE_REF + '[\\s:.\\-–]*(?:n\\.?[º°o]\\.?|n[úu]m\\.?|n[úu]mero)?[\\s:.\\-–]*((?=[A-Za-z0-9./\\-_]*\\d)[A-Za-z0-9][A-Za-z0-9./\\-_]{1,30})', 'g');
var AN_LEGAL = '(?:S\\.?\\s?L\\.?\\s?U\\.?|S\\.?\\s?A\\.?\\s?U\\.?|S\\.?\\s?L\\.?\\s?L\\.?|S\\.?\\s?L\\.?\\s?P\\.?|S\\.?\\s?L\\.?|S\\.?\\s?A\\.?|S\\.?\\s?Coop(?:\\.|erativa)?(?:\\s?And\\.?)?|U\\.?\\s?T\\.?\\s?E\\.?|S\\.?\\s?C\\.?|C\\.?\\s?B\\.?|S\\.?\\s?Com\\.?|Sociedad\\s+(?:Limitada|An[oó]nima|Cooperativa|Civil)(?:\\s+(?:Unipersonal|Profesional))?)';
var AN_WORD = "[A-ZÁÉÍÓÚÑ][A-Za-zÁÉÍÓÚÑáéíóúñü0-9&'\\-]*\\.?";
var AN_RE_EMP = new RegExp('(?<![A-Za-zÁ-ÿ0-9])(' + AN_WORD + '(?:\\s+(?:(?:de|del|la|las|los|y|e)\\s+)?' + AN_WORD + '){0,6})\\s*,?\\s*(' + AN_LEGAL + ')(?![A-Za-zÁ-ÿ0-9])', 'g');
var AN_STOP = ['EL','LA','LOS','LAS','CON','POR','DE','DEL','EN','QUE','Y','A','AL','SE','SU','SUS','UN','UNA','ENTRE','PARA','ESTA','ESTE','DICHA','DICHO','EMPRESA','ENTIDAD','MERCANTIL','SOCIEDAD','LICITADOR','LICITADORA','ADJUDICATARIO','ADJUDICATARIA','CONTRATISTA','SEGUN','TRAS','ANTE','SR','SRA','D','DNA','DON','DONA','FINALIZADO','RESOLUCION','CONTRATO','OFERTA','PROPOSICION','LA','NIF','CIF','CON','SOBRE','FRENTE','TAMBIEN','ASI','COMO','SI','NO','O','E','U'];

var AN_TOK = "(?:[A-ZÁÉÍÓÚÑ][a-záéíóúñü]+(?:-[A-ZÁÉÍÓÚÑ][a-záéíóúñü]+)?|[A-ZÁÉÍÓÚÑ]{2,}(?:-[A-ZÁÉÍÓÚÑ]{2,})?)";
var AN_SEQ = AN_TOK + '(?:\\s+(?:(?:de|del|la|las|los|y)\\s+)?' + AN_TOK + '){0,4}';
var AN_CUES = '(?:D\\.\\s?ª?|D\\.ª|Dña\\.|Dª|Don|Doña|Sr\\.|Sra\\.|Srta\\.|Fdo\\.?\\s?:?|[Rr]epresentad[oa]\\s+por|[Ee]n\\s+nombre\\s+de|[Aa]poderad[oa]\\s+(?:(?:Don|Doña|D\\.|Dña\\.)\\s+)?|[Ee]l\\s+licitador|[Ll]a\\s+licitadora|[Aa]djudicatari[oa]|[Ii]nteresad[oa]|[Nn]ombre\\s*:|[Aa]pellidos\\s*:|[Nn]ombre\\s+y\\s+apellidos\\s*:|[Tt]itular\\s*:|[Dd]irigido\\s+a|Atn\\.?\\s*:?|[Cc]ontratista\\s*:|[Pp]residente\\s*:|[Ss]ecretari[oa]\\s*:)';
var AN_RE_PER_CUE = new RegExp('(?<![A-Za-zÁ-ÿ])' + AN_CUES + '\\s*(' + AN_SEQ + ')', 'g');
var AN_RE_SEQ = new RegExp('(?<![A-Za-zÁ-ÿ])' + AN_SEQ, 'g');
var AN_NOMBRES = ('antonio manuel jose francisco david juan javier jesus daniel carlos miguel alejandro rafael pedro angel pablo sergio fernando luis jorge alberto alvaro diego adrian ivan ruben raul oscar enrique ramon vicente andres joaquin santiago eduardo victor roberto jaime mario ignacio marcos hugo gonzalo julian tomas guillermo felix gabriel nicolas rodrigo lucas martin samuel cristian benito emilio agustin gregorio lorenzo ricardo salvador mateo leonardo maria ana isabel laura cristina marta lucia elena paula sara patricia raquel beatriz rocio monica silvia sonia alicia irene andrea angela natalia eva nuria teresa concepcion josefa francisca antonia dolores juana manuela rosario yolanda susana esther julia noelia lorena miriam marina claudia inmaculada encarnacion margarita ines aurora begona belen carolina veronica lidia olga ainhoa adela amelia cecilia clara diana emilia eugenia gloria alfonso amador baltasar bartolome cayetano celestino cesar damian domingo eloy ernesto esteban eugenio fabian faustino fermin florencio gerardo german gines hector horacio ismael isidro jeronimo leandro leopoldo lucio marino matias maximo moises narciso nestor nicanor octavio patricio placido prudencio remigio renato reyes saturnino sebastian severiano silvestre simon tadeo teodoro timoteo valentin venancio xavier yago zacarias').split(/\s+/).reduce(function(o, k){ o[k] = 1; return o; }, {});
var AN_NOPER = ['SEVILLA','ANDALUCIA','ESPANA','MADRID','CONTRATACION','DIPUTACION','AYUNTAMIENTO','JUNTA','SERVICIO','PROVINCIAL','TESORERIA','SECRETARIA','INTERVENCION','PRESIDENCIA','ALCALDIA','ESTADO','GOBIERNO','MINISTERIO','CONSEJERIA','UNION','EUROPEA','LEY','REAL','DECRETO','ORDEN','ARTICULO','PLIEGO','CLAUSULA','LOTE','ANEXO','EXPEDIENTE','RESOLUCION'];

function anTrimSeq(seq){
  var toks = seq.split(/\s+/);
  while (toks.length && /^(de|del|la|las|los|y)$/i.test(toks[toks.length - 1])) toks.pop();
  while (toks.length && AN_STOP.indexOf(anNorm(toks[0])) >= 0) toks.shift();
  return toks.join(' ');
}

/* Devuelve [{s,e,cat,val}] sin resolver solapamientos */
function anDetect(text, opt){
  opt = opt || {};
  var out = [], m, re, on = function(c){ return !opt.cats || opt.cats[c] !== false; };
  function add(s, e, cat, val){ out.push({s: s, e: e, cat: cat, val: val === undefined ? text.slice(s, e) : val}); }
  if (on('csv')){
    re = new RegExp(AN_CODIGO.source, 'g');
    while ((m = re.exec(text))) add(m.index, m.index + m[0].length, 'csv');
  }
  if (on('iban')){
    re = /(?<![A-Za-z0-9])[A-Z]{2}\d{2}(?:[ \-]?[A-Za-z0-9]{4}){2,7}(?:[ \-]?[A-Za-z0-9]{1,3})?(?![A-Za-z0-9])/g;
    while ((m = re.exec(text))){
      var cand = m[0], ok = anIbanOk(cand);
      if (!ok){ var c2 = cand.replace(/[ \-]?[A-Za-z0-9]{1,3}$/, ''); if (c2 !== cand && anIbanOk(c2)){ cand = c2; ok = true; } }
      if (ok) add(m.index, m.index + cand.length, 'iban');
    }
    re = /(?<!\d)\d{4}[\s-]?\d{4}[\s-]?\d{2}[\s-]?\d{10}(?!\d)/g;
    while ((m = re.exec(text))) add(m.index, m.index + m[0].length, 'iban');
  }
  if (on('nif')){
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
  if (on('ref')){
    re = new RegExp(AN_RE_REF.source, 'g');
    while ((m = re.exec(text))){
      var id = m[1].replace(/[.,;:\-\/_]+$/, '');
      if (id.length < 3 || !/\d/.test(id)) continue;
      var st2 = m.index + m[0].lastIndexOf(m[1]);
      add(st2, st2 + id.length, 'ref', id);
    }
    re = /(?<![A-Za-z0-9])(?:\d{4}\/[A-Z]{2,8}\/\d{2,}|[A-Z]{2,8}[-\/]\d{4}[-\/]\d{3,})(?![A-Za-z0-9])/g;
    while ((m = re.exec(text))) add(m.index, m.index + m[0].length, 'ref');
  }
  if (on('otroid')){
    re = /(?<![A-Za-z0-9])\d{7}[A-Z]{2}\d{4}[A-Z]\d{4}[A-Z]{2}(?![A-Za-z0-9])/g;
    while ((m = re.exec(text))) add(m.index, m.index + m[0].length, 'otroid');
    re = /(?:[Ss]eguridad\s+[Ss]ocial|afiliaci[oó]n|\bNSS\b|N[º°o]\.?\s*(?:de\s+)?SS|[Cc]olegiad[oa])[^\d\n]{0,25}?((?:\d{2}[\s\/-]?\d{8}[\s\/-]?\d{2})|(?:\d{3,7}))(?!\d)/g;
    while ((m = re.exec(text))){ var st3 = m.index + m[0].lastIndexOf(m[1]); add(st3, st3 + m[1].length, 'otroid'); }
  }
  if (on('email')){
    re = /[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}/g;
    while ((m = re.exec(text))) add(m.index, m.index + m[0].length, 'email', m[0].toLowerCase());
  }
  if (on('tel')){
    re = /(?<![\d.,])(?:(?:\+|00)34[\s.\-]?)?[6-9]\d{2}(?:[\s.\-]?\d{3}[\s.\-]?\d{3}|[\s.\-]?\d{2}[\s.\-]?\d{2}[\s.\-]?\d{2})(?!\d|,\d)/g;
    while ((m = re.exec(text))) add(m.index, m.index + m[0].length, 'tel', m[0].replace(/\D/g, '').replace(/^(0034|34)(?=\d{9}$)/, ''));
  }
  if (on('matricula')){
    re = /(?<![A-Za-z0-9])\d{4}[\s-]?[BCDFGHJKLMNPRSTVWXYZ]{3}(?![A-Za-z0-9])/g;
    while ((m = re.exec(text))) add(m.index, m.index + m[0].length, 'matricula', m[0].replace(/[\s-]/g, ''));
  }
  if (on('dir')){
    re = new RegExp(AN_RE_DIR.source, 'g');
    while ((m = re.exec(text))) add(m.index, m.index + m[0].length, 'dir', m[0].replace(/\s+/g, ' ').trim().toUpperCase());
  }
  if (on('empresa')){
    re = new RegExp(AN_RE_EMP.source, 'g');
    while ((m = re.exec(text))){
      var name = anTrimSeq(m[1]);
      if (!name) continue;
      var skip = m[1].length - m[1].replace(/^\s+/, '').length, startAt = m.index + m[0].indexOf(name, 0);
      add(startAt, m.index + m[0].length, 'empresa', anNorm(name));
    }
  }
  if (on('persona')){
    re = new RegExp(AN_RE_PER_CUE.source, 'g');
    while ((m = re.exec(text))){
      var seq = anTrimSeq(m[1]);
      if (!seq || AN_NOPER.indexOf(anNorm(seq.split(' ')[0])) >= 0) continue;
      var st = m.index + m[0].lastIndexOf(m[1]);
      var off = m[1].indexOf(seq);
      add(st + off, st + off + seq.length, 'persona', anNorm(seq));
    }
    re = new RegExp(AN_RE_SEQ.source, 'g');
    while ((m = re.exec(text))){
      var toks = m[0].split(/\s+/);
      if (toks.length < 2) continue;
      var f = anNorm(toks[0]).toLowerCase();
      if (!AN_NOMBRES[f]) continue;
      if (AN_NOPER.indexOf(anNorm(toks[1])) >= 0) continue;
      add(m.index, m.index + m[0].length, 'persona', anNorm(m[0]));
    }
  }
  return out;
}

/* Términos para propagar: nombre completo, apellidos sueltos, empresa sin forma jurídica */
function anAliases(cat, key){
  var al = [key];
  if (cat === 'persona'){
    var t = key.split(' ').filter(function(w){ return w.length >= 4 && !/^(DE|DEL|LAS|LOS)$/.test(w) && AN_NOPER.indexOf(w) < 0; });
    t.slice(1).forEach(function(w){ al.push(w); });
  }
  return al;
}
function anTermRe(term){
  var map = {a: '[aáàâä]', e: '[eéèêë]', i: '[iíìîï]', o: '[oóòôö]', u: '[uúùûü]', n: '[nñ]'};
  var body = anEsc(term).toLowerCase().replace(/[aeioun]/g, function(c){ return map[c]; }).replace(/ /g, '\\s+');
  return new RegExp('(?<![\\p{L}\\p{N}@])(?<![\\p{L}\\p{N}]\\.)' + body + '(?![\\p{L}\\p{N}@])(?!\\.[\\p{L}\\p{N}])', 'giu');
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
if (typeof module !== 'undefined' && module.exports) module.exports = {anDetect: anDetect, anResolve: anResolve, anAliases: anAliases, anTermRe: anTermRe, anNorm: anNorm, AN_FIRMA: AN_FIRMA, anIbanOk: anIbanOk, anCifOk: anCifOk, AN_CATS: AN_CATS, AN_ORDER: AN_ORDER};
