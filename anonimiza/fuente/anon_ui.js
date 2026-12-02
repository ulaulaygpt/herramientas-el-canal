/* ANONIMIZA · © 2026 Manuel Barrera Anglada · SPDX-License-Identifier: EUPL-1.2 */
/* ---------- ANONIMIZA: aplicación sobre el documento y panel de revisión ---------- */
var AN_MARCADOR = /\[(?:CODIGO|NIF|CUENTA|EMAIL|TELEFONO|MATRICULA|DIRECCION|EMPRESA|PERSONA|APELLIDO|REF|ID|DATO)_\d+\]/g;
/* Texto de un bloque y sus nodos; un <br> cuenta como salto de línea */
function anTexto(el){
  var tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, null), nodes = [], t = '', n;
  while ((n = tw.nextNode())){
    if (n.nodeType === 3){ nodes.push({n: n, s: t.length, e: t.length + n.nodeValue.length}); t += n.nodeValue; }
    else if (n.nodeName === 'BR') t += '\n';
  }
  return {t: t, nodes: nodes};
}
/* Nombres partidos entre dos párrafos consecutivos. Con guion final se unen; sin guion, solo si un nombre
   llega hasta el final del primero y la continuación no parece otra persona, un cargo ni un rótulo. */
function anCruces(blocks, texts, opt, perfil){
  var P = anPerfil(perfil), res = [];
  for (var i = 0; i + 1 < blocks.length; i++){
    var A = blocks[i], B = blocks[i + 1];
    if (A.tagName !== 'P' || A.nextElementSibling !== B || B.tagName !== 'P') continue;
    var a = texts[i].replace(/\s+$/, ''), lead = texts[i + 1].match(/^\s*/)[0].length, b = texts[i + 1].slice(lead);
    if (!b) continue;
    var guion = /\p{L}\p{M}*[-‐‑\u00AD]$/u.test(a) && /^\p{L}/u.test(b), corta = 0, junto;
    if (guion){
      if (/^\p{Ll}/u.test(b)){ corta = 1; junto = a.slice(0, -1) + b; } else junto = a + b;
    } else {
      if (!/\p{L}$/u.test(a) || !/^\p{Lu}/u.test(b)) continue;
      var w = b.match(/^[\p{L}\p{M}'’·\-]+/u)[0], k = anNorm(w);
      if (anEsNombre(w, P) || [P.stop, P.noper, P.corte, P.rol, P.lugar].some(function(l){ return l.indexOf(k) >= 0; })) continue;
      junto = a + ' ' + b;
    }
    var la = a.length - corta, sep = (guion ? 0 : 1);
    anDetect(junto, opt).forEach(function(x){
      if (x.s >= la || x.e <= la + sep) return;
      if (x.cat !== 'persona' && (!guion || (x.cat !== 'empresa' && x.cat !== 'dir' && x.cat !== 'email'))) return;
      var finB = x.e - la - sep;
      res.push({i: i, s: x.s, e: texts[i].replace(/\s+$/, '').length, s2: lead, e2: lead + finB, cat: x.cat, key: anKeyOf(x.cat, x.val), orig: junto.slice(x.s, x.e)});
    });
  }
  return res;
}
/* Palabras de una persona, sin partículas */
function anPiezas(key, P){ return key.split(/[ \-]+/).filter(function(w){ return w && !P.rePart.test(w); }); }
/* Apellidos que pueden corresponder a dos o más personas distintas del documento */
function anAmbiguos(claves, P){
  var llenas = claves.filter(function(k){ return anPiezas(k, P).length > 1; }).map(function(k){ return {k: k, p: anPiezas(k, P)}; });
  var max = llenas.filter(function(a, i){ return !llenas.some(function(b, j){
    return i !== j && a.p.every(function(w){ return b.p.indexOf(w) >= 0; }) && (b.p.length > a.p.length || j < i); }); });
  var res = {};
  max.forEach(function(a){ a.p.slice(1).forEach(function(w){
    if (max.filter(function(b){ return b.p.slice(1).indexOf(w) >= 0; }).length > 1) res[w] = 1; }); });
  claves.forEach(function(k){ if (anPiezas(k, P).length === 1 && max.filter(function(b){ return b.p.indexOf(k) >= 0; }).length > 1) res[k] = 1; });
  return res;
}
/* Posibles restos: palabras de un dato de persona que siguen visibles, o una palabra con mayúscula pegada a un marcador */
function anRestos(txt, entries, P){
  var propias = {}, vistos = {}, res = [], m;
  entries.forEach(function(e){ if (e.on && e.cat === 'persona') anPiezas(e.key.replace(/^[~^]/, ''), P).forEach(function(w){ if (w.length >= 3) propias[w] = 1; }); });
  var anota = function(w){ if (!vistos[w]){ vistos[w] = 1; res.push(w); } };
  var re = /[\p{L}\p{M}][\p{L}\p{M}'’·]*/gu;
  var limpio = txt.replace(AN_MARCADOR, function(x){ return ' '.repeat(x.length); });
  while ((m = re.exec(limpio))){
    var k = anNorm(m[0]);
    if (propias.hasOwnProperty(k) && !(P.comunes.indexOf(k) >= 0 && m[0] === m[0].toLowerCase())) anota(m[0]);
    else if (P.declina && /^\p{Lu}/u.test(m[0])){
      /* forma declinada de una palabra de una persona ya ocultada («Anerekin»): se avisa, no se sustituye */
      var bajas = {}; Object.keys(propias).forEach(function(w){ bajas[w.toLowerCase()] = 1; });
      var rz = anRaiz(m[0], P, bajas);
      if (rz && propias.hasOwnProperty(anNorm(m[0].slice(0, rz)))) anota(m[0]);
      else if (Object.keys(propias).some(function(w){ return w.length >= 4 && k.length > w.length && k.length <= w.length + 9 && k.indexOf(w) === 0; })) anota(m[0]);
    }
  }
  var junto = /\[(?:PERSONA|APELLIDO)_\d+\][ \u00A0\-]+(\p{Lu}[\p{L}\p{M}'’·]+)/gu;
  while ((m = junto.exec(txt))){
    var q = anNorm(m[1]);
    if (![P.stop, P.noper, P.corte, P.rol, P.lugar].some(function(l){ return l.indexOf(q) >= 0; }) && !P.rePart.test(m[1])) anota(m[1]);
  }
  return res;
}
/* Tablas con rótulos de nombre y apellidos: «rótulo | valor» o cabecera con los datos debajo */
function anCeldas(blocks, texts, per, perfil){
  var P = anPerfil(perfil); if (!P.reCampoSolo || !ANON.cats.persona) return;
  var tablas = [], filas = [];
  blocks.forEach(function(el, bi){
    var c = el.closest ? el.closest('td,th') : null; if (!c || !c.parentNode) return;
    var tr = c.parentNode, tb = c.closest('table'); if (!tb) return;
    var t = tablas.indexOf(tb); if (t < 0){ t = tablas.push(tb) - 1; filas[t] = []; }
    var f = null; filas[t].forEach(function(x){ if (x.tr === tr) f = x; });
    if (!f) filas[t].push(f = {tr: tr, celdas: []});
    var col = Array.prototype.indexOf.call(tr.children, c);
    (f.celdas[col] = f.celdas[col] || []).push(bi);
  });
  var clase = function(ids){ if (!ids) return 0; var m = P.reCampoSolo.exec(ids.map(function(i){ return texts[i]; }).join(' ').trim()); return !m ? 0 : m[3] ? 1 : 2; };
  filas.forEach(function(fs){
    var halladas = [], apellido = false;
    var valor = function(ids, k){
      if (k === 2) apellido = true;
      (ids || []).forEach(function(i){ var v = anValorCampo(texts[i].replace(/^\s+/, function(x){ return ' '.repeat(x.length); }), P); if (v) halladas.push({i: i, s: v[0], e: v[0] + v[1], k: k}); });
    };
    var cab = fs[0] ? fs[0].celdas.map(clase) : [];
    var esCab = cab.filter(Boolean).length > 0 && cab.filter(Boolean).length >= (fs[0].celdas.length > 2 ? 1 : 2) && fs.length > 1;
    if (esCab) fs.slice(1).forEach(function(f){ cab.forEach(function(k, col){ if (k) valor(f.celdas[col], k); }); });
    else fs.forEach(function(f){ for (var col = 0; col + 1 < f.celdas.length; col++){ var k = clase(f.celdas[col]); if (k && !clase(f.celdas[col + 1])) valor(f.celdas[col + 1], k); } });
    halladas.forEach(function(h){
      var v = texts[h.i].slice(h.s, h.e);
      if (h.k === 1 && !apellido && !anEsNombre(v.split(/\s+/)[0], P)) return;
      if (per[h.i].some(function(x){ return x.s <= h.s && x.e >= h.e; })) return;
      per[h.i] = per[h.i].filter(function(x){ return x.cat !== 'persona' || x.e <= h.s || x.s >= h.e; });
      per[h.i].push({s: h.s, e: h.e, cat: 'persona', val: anNorm(v)});
    });
  });
}
/* Menciones posteriores: la primera palabra de un nombre completo (nombre de pila o primer apellido) y los
   apellidos de tres letras. Llevan marcador propio para que la recuperación sea exacta. */
function anPosteriores(claves, amb, P){
  var res = [], visto = {};
  var vale = function(w){
    var k = anNorm(w);
    return w.length >= 3 && /^[\p{L}\p{M}'’·\-]+$/u.test(w) && !P.rePart.test(w) && !amb.hasOwnProperty(w) && !anNoPersona(w, P) &&
      ![P.stop, P.noper, P.corte, P.rol, P.lugar, P.comunes].some(function(l){ return l.indexOf(w) >= 0 || l.indexOf(k) >= 0; }) && !P.comunNombre[k];
  };
  claves.forEach(function(key){
    var p = anPiezas(key, P); if (p.length < 2) return;
    var w = key.split(' ')[0];
    if (vale(w) && !visto[w]){ visto[w] = 1; res.push({t: w, cat: 'persona', key: '^' + w, alias: true, propia: true}); }
    key.split(' ').slice(1).forEach(function(a){ if (a.length === 3 && vale(a) && !visto[a]){ visto[a] = 1; res.push({t: a, cat: 'persona', key: key, alias: true, propia: true}); } });
  });
  return res;
}
/* Una mención suelta solo se sustituye si va en mayúscula y no forma parte de otro nombre, santo o lugar */
function anSuelta(t, s, e, P){
  if (!/^\p{Lu}/u.test(t.slice(s, e))) return false;
  if (/^[ \u00A0]+(?:(?:de|del|da|do)[ \u00A0]+)?\p{Lu}/u.test(t.slice(e, e + 30))) return false;
  var antes = t.slice(Math.max(0, s - 40), s);
  var m = /([\p{L}\p{M}'’·\-]+)(\.?)[ \u00A0]+(?:(?:de|del|da|do)[ \u00A0]+)?$/u.exec(antes);
  if (!m) return true;
  var k = anNorm(m[1]);
  if (/^(?:SAN|SANTA|SANTO|SANT|SAO|VIRGEN)$/.test(k) || P.lugar.indexOf(k) >= 0 || P.lugar.indexOf(k.toLowerCase()) >= 0) return false;
  if (!/^\p{Lu}/u.test(m[1])) return true;
  /* punto tras una palabra larga: la frase anterior ha terminado (no es una abreviatura) */
  if (m[2] && m[1].length >= 4) return true;
  /* palabra con mayúscula delante: solo se admite si abre la frase */
  return /(?:^|[.!?:;\n(«"“\]])[ \u00A0]*$/.test(antes.slice(0, m.index));
}
var ANON = {go: false, key: '', perfil: null, restos: [], cands: [], ignore: {}, manual: [], cats: {}, entries: [], warns: [], stats: {blocks: 0, hits: 0}};
AN_ORDER.forEach(function(c){ ANON.cats[c] = true; });

function anOlvidar(){ ANON.cands = []; ANON.go = false; ANON.key = ''; ANON.perfil = null; ANON.manual = []; ANON.ignore = {}; ANON.entries = []; ANON.warns = [];
  ['anonRestoreIn', 'anonRestoreOut', 'anonManual'].forEach(function(id){ var el = $(id); if (el) el.value = ''; }); }

function anKeyOf(cat, val){
  if (cat === 'nif' || cat === 'iban' || cat === 'matricula' || cat === 'tel' || cat === 'ref' || cat === 'otroid') return val.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
  if (cat === 'email') return val.toLowerCase();
  return anNorm(val);
}
function anLeafBlocks(body){
  var sel = 'p,li,td,th,h1,h2,h3,h4,h5,h6,div';
  var all = Array.prototype.slice.call(body.querySelectorAll(sel));
  return all.filter(function(el){ return !el.querySelector(sel); });
}
function anReplaceInBlock(el, matches){
  var nodes = anTexto(el).nodes;
  for (var k = matches.length - 1; k >= 0; k--){
    var m = matches[k], first = true;
    for (var i = 0; i < nodes.length; i++){
      var nd = nodes[i];
      if (nd.e <= m.s || nd.s >= m.e) continue;
      var a = Math.max(m.s, nd.s) - nd.s, b = Math.min(m.e, nd.e) - nd.s, v = nd.n.nodeValue;
      nd.n.nodeValue = v.slice(0, a) + (first ? m.ph : '') + v.slice(b);
      first = false;
    }
  }
}

function anonApply(html){
  ANON.warns = []; ANON.entries = []; ANON.cands = [];
  var akey = (state.src || '') + '|' + String((state.raw || '').length) + '|' + String((state.text || '').length);
  if (akey !== ANON.key){ ANON.key = akey; ANON.go = false; ANON.perfil = null; ANON.manual = []; ANON.ignore = {}; }
  if (!ANON.go){ anRenderPanel(); return html; }
  if (!html){ anRenderPanel(); return html; }
  var doc = new DOMParser().parseFromString('<body>' + html + '</body>', 'text/html'), body = doc.body;
  var nfc = document.createTreeWalker(body, NodeFilter.SHOW_TEXT, null), tn;
  while ((tn = nfc.nextNode())) tn.nodeValue = tn.nodeValue.normalize('NFC');
  var blocks = anLeafBlocks(body), removed = 0, perfil = ANON.perfil || AN_IDIOMA, firma = anPerfil(perfil).firma;
  if (ANON.cats.csv){
    blocks.forEach(function(el){
      var t = el.textContent;
      if (t.length < 400 && firma.test(t)){
        if (/^(P|LI|H\d|DIV)$/.test(el.tagName) && el.parentNode) el.parentNode.removeChild(el); else el.textContent = '';
        el.__gone = true; removed++;
      }
    });
    blocks = blocks.filter(function(el){ return !el.__gone; });
  }
  ANON.stats.blocks = removed;
  var texts = blocks.map(function(el){ return anTexto(el).t; });
  var opt = {cats: ANON.cats, perfil: perfil}, P = anPerfil(perfil);
  /* un rótulo de apellidos en cualquier línea confirma que «Nombre:» se refiere a una persona */
  var hayApellido = !!P.reCampo && texts.some(function(t){ var re = new RegExp(P.reCampo.source, 'giu'), m; while ((m = re.exec(t))) if (m[2]) return true; return false; });
  opt.hayApellido = hayApellido;
  /* pasada 1: detección directa */
  var per = texts.map(function(t){ return anDetect(t, opt); });
  if (P.declina){
    /* segunda lectura: las palabras ya detectadas sirven para reconocer sus formas declinadas */
    var raices = {};
    per.forEach(function(list){ list.forEach(function(x){ if (x.cat === 'persona') anPiezas(anNorm(x.val), P).forEach(function(w){ if (w.length >= 3) raices[w.toLowerCase()] = 1; }); }); });
    opt = {cats: ANON.cats, perfil: perfil, raices: raices, hayApellido: hayApellido};
    per = texts.map(function(t){ return anDetect(t, opt); });
  }
  anCeldas(blocks, texts, per, perfil);
  var cruces = ANON.cats.persona || ANON.cats.empresa || ANON.cats.dir || ANON.cats.email ? anCruces(blocks, texts, opt, perfil) : [];
  /* términos de propagación (personas, empresas) + manuales */
  var terms = [], claves = [], visto = {}, mayus = {};
  var directas = cruces.slice();
  per.forEach(function(list){ list.forEach(function(x){ directas.push({cat: x.cat, key: anKeyOf(x.cat, x.val), orig: x.val, texto: null, x: x}); }); });
  per.forEach(function(list, bi){ list.forEach(function(x){
    if (x.cat === 'persona') texts[bi].slice(x.s, x.e).split(/[\s\-]+/).forEach(function(w){ if (/^\p{Lu}/u.test(w)) mayus[anNorm(w)] = 1; });
  }); });
  cruces.forEach(function(x){ if (x.cat === 'persona') x.orig.split(/[\s\-]+/).forEach(function(w){ if (/^\p{Lu}/u.test(w)) mayus[anNorm(w)] = 1; }); });
  directas.forEach(function(x){ if (x.cat === 'persona' && !visto[x.key]){ visto[x.key] = 1; claves.push(x.key); } });
  var amb = anAmbiguos(claves, P);
  directas.forEach(function(x){
    if (x.cat !== 'persona' && x.cat !== 'empresa') return;
    anAliases(x.cat, x.key, perfil).forEach(function(al){
      var dudoso = x.cat === 'persona' && amb.hasOwnProperty(al);
      terms.push({t: al, cat: x.cat, key: dudoso ? '~' + al : x.key, alias: al !== x.key});
    });
  });
  Object.keys(amb).forEach(function(w){ terms.push({t: w, cat: 'persona', key: '~' + w, alias: true}); });
  anPosteriores(claves, amb, P).forEach(function(x){ terms.push(x); });
  ANON.manual.forEach(function(mn){ terms.push({t: anNorm(mn.text), cat: mn.cat, key: anKeyOf(mn.cat, mn.text), manual: true}); });
  var seenT = {}; terms = terms.filter(function(x){ var k = (x.manual ? 'm|' : '') + x.cat + '|' + x.t; if (seenT[k]) return false; seenT[k] = 1; return true; })
    .sort(function(a, b){ return b.t.length - a.t.length; });
  var termRes = terms.map(function(x){ return anTermRe(x.t, x.cat === 'persona' && !x.manual ? P : null); });
  var claveDe = function(cat, key){ return cat === 'persona' && amb.hasOwnProperty(key) ? '~' + key : key; };
  /* pasada 2: resolver y numerar */
  var counters = {}, entryMap = {}, order = [], hits = 0;
  var plans = [];
  texts.forEach(function(t, bi){
    var list = per[bi].map(function(x){ return {s: x.s, e: x.e, cat: x.cat, key: claveDe(x.cat, anKeyOf(x.cat, x.val)), orig: t.slice(x.s, x.e)}; });
    var vista = anVista(t);
    terms.forEach(function(tm, ti){
      termRes[ti].lastIndex = 0; var m;
      while ((m = termRes[ti].exec(vista.t))){
        if (!m[0].length){ termRes[ti].lastIndex++; continue; }
        /* «el campo»: palabra corriente en minúscula tras determinante, cuando el apellido se detectó con mayúscula */
        if (tm.alias && tm.cat === 'persona' && P.comunes.indexOf(tm.t) >= 0 && mayus[tm.t] && m[0] === m[0].toLowerCase() && P.reDet.test(vista.t.slice(Math.max(0, m.index - 12), m.index))) continue;
        var s = vista.map ? vista.map[m.index] : m.index, e = vista.map ? vista.map[m.index + m[0].length - 1] + 1 : m.index + m[0].length;
        if (tm.propia && !anSuelta(t, s, e, P)) continue;
        list.push({s: s, e: e, cat: tm.manual ? 'manual' : tm.cat, mcat: tm.cat, key: tm.key, orig: t.slice(s, e)});
      }
    });
    cruces.forEach(function(c){
      if (c.i === bi) list.push({s: c.s, e: c.e, cat: c.cat, key: claveDe(c.cat, c.key), orig: c.orig, cruce: c});
      if (c.i + 1 === bi) list.push({s: c.s2, e: c.e2, cat: c.cat, key: claveDe(c.cat, c.key), orig: c.orig, cont: c});
    });
    /* un nombre partido prevalece sobre lo que se detectó en una sola de sus mitades */
    list.filter(function(x){ return x.cruce || x.cont; }).forEach(function(c){
      list = list.filter(function(x){ return x === c || x.cruce || x.cont || x.cat !== c.cat || x.s < c.s || x.e > c.e; });
    });
    var res = anResolve(list);
    /* la segunda mitad de un nombre partido solo se usa si se aceptó la primera */
    res = res.filter(function(x){ return !x.cont || x.cont.usado; });
    res.forEach(function(x){ if (x.cruce) x.cruce.usado = true; });
    res.forEach(function(x){
      if (x.cont) return;
      var cat = x.cat === 'manual' ? x.mcat : x.cat, ek = cat + '|' + x.key;
      var ent = entryMap[ek];
      if (!ent){
        ent = entryMap[ek] = {cat: cat, key: x.key, ek: ek, amb: x.key.charAt(0) === '~', orig: x.orig, variants: {}, count: 0, ph: null, on: !ANON.ignore[ek]};
        order.push(ent);
      }
      ent.variants[x.orig] = 1; ent.count++;
      if (x.orig.length > ent.orig.length && (cat === 'persona' || cat === 'empresa')) ent.orig = x.orig;
    });
    plans.push(res);
  });
  order.forEach(function(ent){
    if (!ent.on) return;
    var c = ent.amb ? 'apellido' : ent.cat;
    counters[c] = (counters[c] || 0) + 1;
    ent.ph = '[' + (ent.amb ? 'APELLIDO' : AN_CATS[ent.cat].ph) + '_' + counters[c] + ']';
  });
  blocks.forEach(function(el, bi){
    var ms = [];
    plans[bi].forEach(function(x){
      var cat = x.cat === 'manual' ? x.mcat : x.cat, ent = entryMap[cat + '|' + x.key];
      if (ent && ent.on){ ms.push({s: x.s, e: x.e, ph: x.cont ? '' : ent.ph}); if (!x.cont) hits++; }
    });
    if (ms.length) anReplaceInBlock(el, ms);
  });
  ANON.stats.hits = hits;
  ANON.entries = order;
  var out = body.innerHTML;
  /* verificación final: lo seguro que aún quede en el texto */
  var left = {}, txt = body.textContent, residual = 0;
  ['nif', 'iban', 'email', 'tel', 'ref', 'otroid'].forEach(function(c){
    var o = {}; AN_ORDER.forEach(function(k){ o[k] = (k === c); }); var found = anDetect(txt, {cats: o, perfil: perfil});
    if (found.length){ left[c] = found.length; residual += found.length; }
  });
  if (firma.test(txt) && ANON.cats.csv) left.csv = 1;
  if (residual || left.csv){
    ANON.warns.push(anM('Verificación final: aún quedan posibles datos sin sustituir ({lista}). Es lo que has desmarcado o lo que está dentro de un texto largo: revísalo.',
      {lista: function(){ return Object.keys(left).map(function(c){ return anT(AN_CATS[c].label).toLowerCase() + ': ' + left[c]; }).join('; '); }}));
  }
  var dudas = order.filter(function(e){ return e.on && e.amb; });
  if (dudas.length) ANON.warns.push(anM('Apellidos que pueden corresponder a varias personas ({n}): se ocultan con un marcador propio, [APELLIDO_n], sin atribuirlos a ninguna.', {n: dudas.length}));
  var restos = ANON.cats.persona ? anRestos(blocks.map(function(el){ return anTexto(el).t; }).join('\n'), order, P) : [];
  ANON.restos = restos;
  if (restos.length) ANON.warns.push(anM('Posibles restos identificativos ({n}): {lista}. Revísalos. Que no aparezca este aviso no significa que el documento esté anonimizado.',
    {n: restos.length, lista: restos.slice(0, 8).join(', ') + (restos.length > 8 ? '…' : '')}));
  if (!order.length && !removed) ANON.warns.push(anM('No se ha detectado ningún dato. Si el documento sí los tiene, añade los términos a mano en el panel de revisión.'));
  if (removed) ANON.warns.push(anN(removed, 'Se han eliminado {n} bloque de firma o verificación.', 'Se han eliminado {n} bloques de firma o verificación.'));
  ANON.cands = anCandidatos(texts, blocks.map(function(el){ return anTexto(el).t; }), opt, perfil);
  if (ANON.cands.length) ANON.warns.push(anM('Hay posibles datos que no se han ocultado ({n}). Revísalos en el panel: tú decides.', {n: ANON.cands.length}));
  anRenderPanel();
  return out;
}
/* Candidatos de revisión: dudas del propio análisis y palabras vecinas de una persona que siguen visibles.
   No se sustituye ninguno: solo se ofrecen para que quien revisa decida. */
function anCandidatos(antes, despues, opt, perfil){
  if (!ANON.cats.persona && !ANON.cats.dir) return [];
  var P = anPerfil(perfil), todos = [], vistos = {}, res = [], visible = despues.join('\n');
  antes.forEach(function(t){
    var l = []; anDetect(t, {cats: opt.cats, perfil: perfil, raices: opt.raices, hayApellido: opt.hayApellido, cand: l}); l.forEach(function(c){ todos.push(c); });
  });
  if (ANON.cats.persona) despues.forEach(function(t){ anVecinos(t, P).forEach(function(c){ todos.push(c); }); });
  /* los restos avisados (p. ej. un nombre de pila suelto) se ofrecen también para ocultarlos con un toque */
  if (ANON.cats.persona) ANON.restos.forEach(function(w){ todos.push({cat: 'persona', orig: w}); });
  var sigue = function(orig){ return new RegExp('(?<![\\p{L}\\p{M}\\p{N}])' + orig.split(/\s+/).map(anEsc).join('\\s+') + '(?![\\p{L}\\p{M}\\p{N}])', 'u').test(visible); };
  todos.forEach(function(c){
    var k = c.cat + '|' + anNorm(c.orig);
    if (vistos[k] || ANON.cats[c.cat] === false) return;
    if (!sigue(c.orig)) return;
    vistos[k] = 1; res.push({cat: c.cat, orig: c.orig.replace(/\s+/g, ' ')});
  });
  return res.concat(anComplementaria(antes, res, perfil, sigue)).slice(0, 50);
}
/* Detección complementaria: los demás perfiles lingüísticos releen el documento en busca de datos que sigan
   visibles. Solo propone candidatos, indicando el perfil que los ha visto: nunca sustituye nada. */
function anComplementaria(textos, previos, perfil, sigue){
  var P = anPerfil(perfil), hallados = [];
  var cats = {}; AN_ORDER.forEach(function(k){ cats[k] = (k === 'persona' || k === 'dir' || k === 'empresa') && ANON.cats[k] !== false; });
  (AN_COMPLEMENTA[perfil] || Object.keys(AN_COMBINA)).forEach(function(id){
    if (id === perfil) return;
    var Q = anPerfil(id);
    textos.forEach(function(t){
      anDetect(t, {cats: cats, perfil: id}).forEach(function(x){
        if (!cats[x.cat]) return;
        var orig = t.slice(x.s, x.e).replace(/\s+/g, ' ').trim();
        if (orig.length < 3 || orig.length > 120 || !sigue(orig)) return;
        if (x.cat === 'persona'){
          var utiles = orig.split(/[\s\-]+/).filter(function(w){
            var k = anNorm(w);
            return w.length >= 3 && !P.rePart.test(w) && !anNoPersona(w, P) && ![P.stop, P.noper, P.rol, P.lugar, Q.stop].some(function(l){ return l.indexOf(k) >= 0; });
          });
          if (!utiles.length || !/\p{Lu}/u.test(orig) && !anEsNombre(orig.split(' ')[0], Q)) return;
        }
        hallados.push({cat: x.cat, orig: orig, via: id, n: anNorm(orig)});
      });
    });
  });
  var dentro = function(a, b){ return (' ' + b + ' ').indexOf(' ' + a + ' ') >= 0; };
  var base = previos.map(function(x){ return anNorm(x.orig); }), out = [];
  hallados.sort(function(a, b){ return b.n.length - a.n.length; }).forEach(function(h){
    if (base.some(function(b){ return dentro(h.n, b) || dentro(b, h.n); })) return;
    if (out.some(function(o){ return dentro(h.n, o.n); })) return;
    out.push(h);
  });
  return out.map(function(h){ return {cat: h.cat, orig: h.orig, via: h.via}; });
}

/* Aviso cuando el idioma elegido no es el del análisis: el documento solo cambia si se pide expresamente */
function anAvisoPerfil(vis){
  var c = $('anonPerfilAviso');
  if (!c){ c = document.createElement('div'); c.id = 'anonPerfilAviso'; c.className = 'warn'; c.setAttribute('role', 'status'); $('anonPanel').insertBefore(c, $('anonCatsBox')); }
  c.innerHTML = ''; c.hidden = !(vis && ANON.perfil && ANON.perfil !== AN_IDIOMA);
  if (c.hidden) return;
  var p = document.createElement('p'); p.textContent = anT('Documento analizado con el perfil «{perfil}». Cambiar el idioma no ha modificado el resultado.', {perfil: AN_NOMBRE_IDIOMA[ANON.perfil]});
  var q = document.createElement('p'); q.textContent = anT('Se conservan tus correcciones, pero la numeración de los marcadores puede cambiar: vuelve a descargar la tabla de equivalencias.');
  var b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.id = 'anonReanalizar'; b.textContent = anT('Volver a analizar con el perfil «{perfil}»', {perfil: AN_NOMBRE_IDIOMA[AN_IDIOMA]});
  b.addEventListener('click', function(){ ANON.perfil = AN_IDIOMA; render(); toast(anT('Analizado de nuevo. Revisa el resultado.')); });
  c.appendChild(p); c.appendChild(q); c.appendChild(b);
}

/* Cambio de idioma: solo interfaz. El resultado se vuelve a pintar con el perfil con el que se analizó. */
function anIdioma(id){
  AN_IDIOMA = AN_NOMBRE_IDIOMA.hasOwnProperty(id) ? id : 'es';
  document.documentElement.lang = AN_LANG[AN_IDIOMA];
  anPintaEstatico();
  var d = $('dropMsg'); if (d && d.__anm) d.textContent = String(d.__anm);
  $('anonCats').innerHTML = '';
  if (state.raw || state.text) render();
  else { anRenderPanel(); var v = $('preview').querySelector('span'); if (v) v.textContent = anT('El resultado aparecerá aquí.'); $('warns').innerHTML = ''; }
}

function anMark(){
  var root = $('preview'), tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), nodes = [], n;
  while ((n = tw.nextNode())) nodes.push(n);
  var re = new RegExp(AN_MARCADOR.source, 'g');
  nodes.forEach(function(nd){
    var v = nd.nodeValue; re.lastIndex = 0;
    if (!re.test(v)) return;
    var frag = document.createDocumentFragment(), last = 0, m; re.lastIndex = 0;
    while ((m = re.exec(v))){
      if (m.index > last) frag.appendChild(document.createTextNode(v.slice(last, m.index)));
      var mk = document.createElement('mark'); mk.className = 'ph'; mk.textContent = m[0]; frag.appendChild(mk);
      last = m.index + m[0].length;
    }
    if (last < v.length) frag.appendChild(document.createTextNode(v.slice(last)));
    nd.parentNode.replaceChild(frag, nd);
  });
}

function anCsv(){
  var rows = [['marcador', 'categoria', 'valor_original', 'otras_formas', 'veces'].map(function(h){ return anT(h); })];
  ANON.entries.forEach(function(e){
    if (!e.on) return;
    var others = Object.keys(e.variants).filter(function(v){ return v !== e.orig; }).join(' | ');
    rows.push([e.ph, anT(e.amb ? 'Apellido ambiguo (varias personas posibles)' : AN_CATS[e.cat].label), e.orig, others, e.count]);
  });
  return '﻿' + rows.map(function(r){ return r.map(function(c){ return '"' + String(c).replace(/"/g, '""') + '"'; }).join(';'); }).join('\r\n');
}

function anRenderPanel(){
  var P = $('anonPanel'); if (!P) return;
  var has = !!(state.raw || state.text), vis = !!(ANON.go && has);
  P.hidden = !vis;
  var ob = $('anonOut'); if (ob) ob.hidden = !vis;
  var gb = $('anonGo'); if (gb) gb.disabled = !has;
  var fi = $('fileInfo'); if (fi) fi.textContent = has ? anT('Cargado: {nombre}', {nombre: state.src || anT('texto pegado')}) : '';
  var cw = $('anonCats');
  if (!cw.firstChild){
    AN_ORDER.forEach(function(c){
      var lb = document.createElement('label'); lb.className = 'chk';
      var cb = document.createElement('input'); cb.type = 'checkbox'; cb.checked = ANON.cats[c] !== false; cb.dataset.cat = c;
      lb.appendChild(cb); lb.appendChild(document.createTextNode(' ' + anT(AN_CATS[c].label))); cw.appendChild(lb);
    });
  }
  var sm = $('anonSummary'); sm.innerHTML = '';
  var on = ANON.entries.filter(function(e){ return e.on; });
  [String(anN(on.length, '{n} dato distinto', '{n} datos distintos')), String(anN(ANON.stats.hits, '{n} sustitución', '{n} sustituciones'))].forEach(function(t){
    var s = document.createElement('span'); s.className = 'chip'; s.textContent = t; sm.appendChild(s);
  });
  anAvisoPerfil(vis);
  anPintaCandidatos(vis);
  var ls = $('anonList'); ls.innerHTML = '';
  if (!ANON.entries.length){ return; }
  var tb = document.createElement('table'); tb.className = 'anlist';
  tb.innerHTML = '<thead><tr>' + ['Usar', 'Marcador', 'Categoría', 'Dato original', 'Veces'].map(function(h){ return '<th>' + anT(h) + '</th>'; }).join('') + '</tr></thead>';
  var tbody = document.createElement('tbody');
  ANON.entries.forEach(function(e){
    var tr = document.createElement('tr');
    var td1 = document.createElement('td'), cb = document.createElement('input'); cb.type = 'checkbox'; cb.checked = e.on; cb.dataset.ek = e.ek; cb.setAttribute('aria-label', anT('Anonimizar {dato}', {dato: function(){ return e.orig; }}));
    td1.appendChild(cb); tr.appendChild(td1);
    [e.ph || anT('(no se usa)'), anT(e.amb ? 'Apellido ambiguo (varias personas posibles)' : AN_CATS[e.cat].label), e.orig.length > 60 ? e.orig.slice(0, 57) + '…' : e.orig, String(e.count)].forEach(function(t){
      var td = document.createElement('td'); td.textContent = t; tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });
  tb.appendChild(tbody); ls.appendChild(tb);
}

function anPintaCandidatos(vis){
  var c = $('anonCands'), ls = $('anonList');
  if (!c){ c = document.createElement('div'); c.id = 'anonCands'; c.className = 'warn'; ls.parentNode.insertBefore(c, ls); }
  c.innerHTML = ''; c.hidden = !(vis && ANON.cands && ANON.cands.length);
  if (c.hidden) return;
  var p = document.createElement('p'); p.textContent = anT('Para revisar: no se han ocultado. Pulsa «Ocultar» solo si es un dato personal.'); c.appendChild(p);
  var ul = document.createElement('ul'); ul.style.margin = '0'; ul.style.paddingLeft = '1.1em';
  ANON.cands.forEach(function(x){
    var li = document.createElement('li'); li.style.margin = '.35em 0';
    var s = document.createElement('span'); s.textContent = x.orig + ' '; s.style.overflowWrap = 'anywhere';
    var b = document.createElement('button'); b.type = 'button'; b.className = 'btn anon-cand'; b.textContent = anT('Ocultar'); b.setAttribute('aria-label', anT('Anonimizar {dato}', {dato: function(){ return x.orig; }}));
    b.addEventListener('click', function(){ ANON.manual.push({text: x.orig, cat: x.cat}); render(); toast(anT('Añadido: se sustituye en todo el documento')); });
    li.appendChild(s); li.appendChild(b);
    if (x.via){ var v = document.createElement('small'); v.className = 'anon-via'; v.lang = AN_LANG[x.via]; v.textContent = ' (' + AN_NOMBRE_IDIOMA[x.via] + ')'; li.appendChild(v); }
    ul.appendChild(li);
  });
  c.appendChild(ul);
}

(function anInit(){
  var P = $('anonPanel'); if (!P) return;
  document.addEventListener('DOMContentLoaded', function(){ anRecogeEstatico(); });
  window.ecT = anT;
  var sel = $('ec-idioma');
  Object.keys(AN_NOMBRE_IDIOMA).forEach(function(id){ if (sel.querySelector('option[value="' + id + '"]')) return; var o = document.createElement('option'); o.value = id; o.lang = AN_LANG[id]; o.textContent = AN_NOMBRE_IDIOMA[id]; sel.appendChild(o); });
  sel.value = 'es';
  sel.addEventListener('change', function(){ anIdioma(this.value); anRecuerda(this.value); });
  document.addEventListener('DOMContentLoaded', function(){ var l = anRecordado(); if (l !== AN_IDIOMA){ sel.value = l; anIdioma(l); } });
  P.addEventListener('change', function(ev){
    var t = ev.target;
    if (t.dataset && t.dataset.cat){ ANON.cats[t.dataset.cat] = t.checked; render(); }
    else if (t.dataset && t.dataset.ek){ if (t.checked) delete ANON.ignore[t.dataset.ek]; else ANON.ignore[t.dataset.ek] = true; render(); }
  });
  $('anonGo').addEventListener('click', function(){
    ANON.go = true; ANON.perfil = AN_IDIOMA; render();
    var o = $('anonOut'); if (o && !o.hidden && o.scrollIntoView) o.scrollIntoView({behavior: 'smooth', block: 'start'});
  });
  $('anonDl').addEventListener('click', function(){
    var r = document.querySelector('input[name=anFmt]:checked'), f = r ? r.value : 'docx';
    var b = document.querySelector('.dl[data-fmt="' + f + '"]'); if (b) b.click();
  });
  $('anonAdd').addEventListener('click', function(){
    var v = $('anonManual').value.trim();
    if (v.length < 2){ toast(anT('Escribe el texto que quieres ocultar.')); return; }
    ANON.manual.push({text: v, cat: $('anonManualCat').value});
    $('anonManual').value = ''; render(); toast(anT('Añadido: se sustituye en todo el documento'));
  });
  $('anonClave').addEventListener('click', function(){
    if (!ANON.entries.some(function(e){ return e.on; })){ toast(anT('No hay datos sustituidos.')); return; }
    dxSave(new Blob([anCsv()], {type: 'text/csv;charset=utf-8'}), anT('documento_CLAVE.csv'));
  });
  $('anonRestoreBtn').addEventListener('click', function(){
    var s = $('anonRestoreIn').value, map = {};
    ANON.entries.forEach(function(e){ if (e.on) map[e.ph] = e.orig; });
    $('anonRestoreOut').value = s.replace(AN_MARCADOR, function(p){ return map[p] !== undefined ? map[p] : p; });
  });
  $('anonRestoreCopy').addEventListener('click', function(){
    var o = $('anonRestoreOut'); o.select();
    try { document.execCommand('copy'); toast(anT('Texto con datos reales copiado')); } catch(e){ toast(anT('Selecciona y copia el texto')); }
  });
})();
