/* ANONIMIZA · © 2026 Manuel Barrera Anglada · SPDX-License-Identifier: EUPL-1.2 */
/* ---------- ANONIMIZA: aplicación sobre el documento y panel de revisión ---------- */
var ANON = {go: false, key: '', ignore: {}, manual: [], cats: {}, entries: [], warns: [], stats: {blocks: 0, hits: 0}};
AN_ORDER.forEach(function(c){ ANON.cats[c] = true; });

function anOlvidar(){ ANON.go = false; ANON.key = ''; ANON.manual = []; ANON.ignore = {}; ANON.entries = []; ANON.warns = [];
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
  var tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), nodes = [], pos = 0, n;
  while ((n = tw.nextNode())){ nodes.push({n: n, s: pos, e: pos + n.nodeValue.length}); pos += n.nodeValue.length; }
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
  ANON.warns = []; ANON.entries = [];
  var akey = (state.src || '') + '|' + String((state.raw || '').length) + '|' + String((state.text || '').length);
  if (akey !== ANON.key){ ANON.key = akey; ANON.go = false; ANON.manual = []; ANON.ignore = {}; }
  if (!ANON.go){ anRenderPanel(); return html; }
  if (!html){ anRenderPanel(); return html; }
  var doc = new DOMParser().parseFromString('<body>' + html + '</body>', 'text/html'), body = doc.body;
  var blocks = anLeafBlocks(body), removed = 0;
  if (ANON.cats.csv){
    blocks.forEach(function(el){
      var t = el.textContent;
      if (t.length < 400 && AN_FIRMA.test(t)){
        if (/^(P|LI|H\d|DIV)$/.test(el.tagName) && el.parentNode) el.parentNode.removeChild(el); else el.textContent = '';
        el.__gone = true; removed++;
      }
    });
    blocks = blocks.filter(function(el){ return !el.__gone; });
  }
  ANON.stats.blocks = removed;
  var texts = blocks.map(function(el){ return el.textContent; });
  var opt = {cats: ANON.cats};
  /* pasada 1: detección directa */
  var per = texts.map(function(t){ return anDetect(t, opt); });
  /* términos de propagación (personas, empresas) + manuales */
  var terms = [];
  per.forEach(function(list){
    list.forEach(function(x){
      if (x.cat !== 'persona' && x.cat !== 'empresa') return;
      var key = anKeyOf(x.cat, x.val);
      anAliases(x.cat, key).forEach(function(a){ terms.push({t: a, cat: x.cat, key: key}); });
    });
  });
  ANON.manual.forEach(function(mn){ terms.push({t: anNorm(mn.text), cat: mn.cat, key: anKeyOf(mn.cat, mn.text), manual: true}); });
  var seenT = {}; terms = terms.filter(function(x){ var k = x.cat + '|' + x.t; if (seenT[k]) return false; seenT[k] = 1; return true; })
    .sort(function(a, b){ return b.t.length - a.t.length; });
  var termRes = terms.map(function(x){ return anTermRe(x.t); });
  /* pasada 2: resolver y numerar */
  var counters = {}, entryMap = {}, order = [], hits = 0;
  var plans = [];
  texts.forEach(function(t, bi){
    var list = per[bi].map(function(x){ return {s: x.s, e: x.e, cat: x.cat, key: anKeyOf(x.cat, x.val), orig: t.slice(x.s, x.e)}; });
    terms.forEach(function(tm, ti){
      termRes[ti].lastIndex = 0; var m;
      while ((m = termRes[ti].exec(t))){
        if (!m[0].length){ termRes[ti].lastIndex++; continue; }
        list.push({s: m.index, e: m.index + m[0].length, cat: tm.manual ? 'manual' : tm.cat, mcat: tm.cat, key: tm.key, orig: m[0]});
      }
    });
    list.forEach(function(x){ if (x.cat === 'manual'){ x.cat = 'manual'; } });
    var res = anResolve(list);
    res.forEach(function(x){
      var cat = x.cat === 'manual' ? x.mcat : x.cat, ek = cat + '|' + x.key;
      var ent = entryMap[ek];
      if (!ent){
        ent = entryMap[ek] = {cat: cat, key: x.key, ek: ek, orig: x.orig, variants: {}, count: 0, ph: null, on: !ANON.ignore[ek]};
        order.push(ent);
      }
      ent.variants[x.orig] = 1; ent.count++;
      if (x.orig.length > ent.orig.length && (cat === 'persona' || cat === 'empresa')) ent.orig = x.orig;
    });
    plans.push(res);
  });
  order.forEach(function(ent){
    if (!ent.on) return;
    counters[ent.cat] = (counters[ent.cat] || 0) + 1;
    ent.ph = '[' + AN_CATS[ent.cat].ph + '_' + counters[ent.cat] + ']';
  });
  blocks.forEach(function(el, bi){
    var ms = [];
    plans[bi].forEach(function(x){
      var cat = x.cat === 'manual' ? x.mcat : x.cat, ent = entryMap[cat + '|' + x.key];
      if (ent && ent.on){ ms.push({s: x.s, e: x.e, ph: ent.ph}); hits++; }
    });
    if (ms.length) anReplaceInBlock(el, ms);
  });
  ANON.stats.hits = hits;
  ANON.entries = order;
  var out = body.innerHTML;
  /* verificación final: lo seguro que aún quede en el texto */
  var left = {}, txt = body.textContent, residual = 0;
  ['nif', 'iban', 'email', 'tel', 'ref', 'otroid'].forEach(function(c){
    var o = {}; AN_ORDER.forEach(function(k){ o[k] = (k === c); }); var found = anDetect(txt, {cats: o});
    if (found.length){ left[c] = found.length; residual += found.length; }
  });
  if (AN_FIRMA.test(txt) && ANON.cats.csv) left.csv = 1;
  if (residual || left.csv){
    ANON.warns.push('Verificación final: aún quedan posibles datos sin sustituir (' +
      Object.keys(left).map(function(c){ return AN_CATS[c].label.toLowerCase() + ': ' + left[c]; }).join('; ') + '). Es lo que has desmarcado o lo que está dentro de un texto largo: revísalo.');
  }
  if (!order.length && !removed) ANON.warns.push('No se ha detectado ningún dato. Si el documento sí los tiene, añade los términos a mano en el panel de revisión.');
  if (removed) ANON.warns.push('Se han eliminado ' + removed + ' bloque' + (removed === 1 ? '' : 's') + ' de firma o verificación.');
  anRenderPanel();
  return out;
}

function anMark(){
  var root = $('preview'), tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), nodes = [], n;
  while ((n = tw.nextNode())) nodes.push(n);
  var re = /\[(?:CODIGO|NIF|CUENTA|EMAIL|TELEFONO|MATRICULA|DIRECCION|EMPRESA|PERSONA|REF|ID|DATO)_\d+\]/g;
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
  var rows = [['marcador', 'categoria', 'valor_original', 'otras_formas', 'veces']];
  ANON.entries.forEach(function(e){
    if (!e.on) return;
    var others = Object.keys(e.variants).filter(function(v){ return v !== e.orig; }).join(' | ');
    rows.push([e.ph, AN_CATS[e.cat].label, e.orig, others, e.count]);
  });
  return '﻿' + rows.map(function(r){ return r.map(function(c){ return '"' + String(c).replace(/"/g, '""') + '"'; }).join(';'); }).join('\r\n');
}

function anRenderPanel(){
  var P = $('anonPanel'); if (!P) return;
  var has = !!(state.raw || state.text), vis = !!(ANON.go && has);
  P.hidden = !vis;
  var ob = $('anonOut'); if (ob) ob.hidden = !vis;
  var gb = $('anonGo'); if (gb) gb.disabled = !has;
  var fi = $('fileInfo'); if (fi) fi.textContent = has ? ('Cargado: ' + (state.src || 'texto pegado')) : '';
  var cw = $('anonCats');
  if (!cw.firstChild){
    AN_ORDER.forEach(function(c){
      var lb = document.createElement('label'); lb.className = 'chk';
      var cb = document.createElement('input'); cb.type = 'checkbox'; cb.checked = true; cb.dataset.cat = c;
      lb.appendChild(cb); lb.appendChild(document.createTextNode(' ' + AN_CATS[c].label)); cw.appendChild(lb);
    });
  }
  var sm = $('anonSummary'); sm.innerHTML = '';
  var on = ANON.entries.filter(function(e){ return e.on; });
  [on.length + ' dato' + (on.length === 1 ? '' : 's') + ' distinto' + (on.length === 1 ? '' : 's'), ANON.stats.hits + (ANON.stats.hits === 1 ? ' sustitución' : ' sustituciones')].forEach(function(t){
    var s = document.createElement('span'); s.className = 'chip'; s.textContent = t; sm.appendChild(s);
  });
  var ls = $('anonList'); ls.innerHTML = '';
  if (!ANON.entries.length){ return; }
  var tb = document.createElement('table'); tb.className = 'anlist';
  tb.innerHTML = '<thead><tr><th>Usar</th><th>Marcador</th><th>Categoría</th><th>Dato original</th><th>Veces</th></tr></thead>';
  var tbody = document.createElement('tbody');
  ANON.entries.forEach(function(e){
    var tr = document.createElement('tr');
    var td1 = document.createElement('td'), cb = document.createElement('input'); cb.type = 'checkbox'; cb.checked = e.on; cb.dataset.ek = e.ek; cb.setAttribute('aria-label', 'Anonimizar ' + e.orig);
    td1.appendChild(cb); tr.appendChild(td1);
    [e.ph || '(no se usa)', AN_CATS[e.cat].label, e.orig.length > 60 ? e.orig.slice(0, 57) + '…' : e.orig, String(e.count)].forEach(function(t){
      var td = document.createElement('td'); td.textContent = t; tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });
  tb.appendChild(tbody); ls.appendChild(tb);
}

(function anInit(){
  var P = $('anonPanel'); if (!P) return;
  P.addEventListener('change', function(ev){
    var t = ev.target;
    if (t.dataset && t.dataset.cat){ ANON.cats[t.dataset.cat] = t.checked; render(); }
    else if (t.dataset && t.dataset.ek){ if (t.checked) delete ANON.ignore[t.dataset.ek]; else ANON.ignore[t.dataset.ek] = true; render(); }
  });
  $('anonGo').addEventListener('click', function(){
    ANON.go = true; render();
    var o = $('anonOut'); if (o && !o.hidden && o.scrollIntoView) o.scrollIntoView({behavior: 'smooth', block: 'start'});
  });
  $('anonDl').addEventListener('click', function(){
    var r = document.querySelector('input[name=anFmt]:checked'), f = r ? r.value : 'docx';
    var b = document.querySelector('.dl[data-fmt="' + f + '"]'); if (b) b.click();
  });
  $('anonAdd').addEventListener('click', function(){
    var v = $('anonManual').value.trim();
    if (v.length < 2){ toast('Escribe el texto que quieres ocultar.'); return; }
    ANON.manual.push({text: v, cat: $('anonManualCat').value});
    $('anonManual').value = ''; render(); toast('Añadido: se sustituye en todo el documento');
  });
  $('anonClave').addEventListener('click', function(){
    if (!ANON.entries.some(function(e){ return e.on; })){ toast('No hay datos sustituidos.'); return; }
    dxSave(new Blob([anCsv()], {type: 'text/csv;charset=utf-8'}), 'documento_CLAVE.csv');
  });
  $('anonRestoreBtn').addEventListener('click', function(){
    var s = $('anonRestoreIn').value, map = {};
    ANON.entries.forEach(function(e){ if (e.on) map[e.ph] = e.orig; });
    $('anonRestoreOut').value = s.replace(/\[(?:CODIGO|NIF|CUENTA|EMAIL|TELEFONO|MATRICULA|DIRECCION|EMPRESA|PERSONA|REF|ID|DATO)_\d+\]/g, function(p){ return map[p] !== undefined ? map[p] : p; });
  });
  $('anonRestoreCopy').addEventListener('click', function(){
    var o = $('anonRestoreOut'); o.select();
    try { document.execCommand('copy'); toast('Texto con datos reales copiado'); } catch(e){ toast('Selecciona y copia el texto'); }
  });
})();
