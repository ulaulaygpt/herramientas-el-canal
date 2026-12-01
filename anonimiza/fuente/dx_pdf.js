/* ANONIMIZA · © 2026 Manuel Barrera Anglada · SPDX-License-Identifier: EUPL-1.2 */
/* ---------- v1.3: leer PDF con texto (pdf.js incrustado, sin red) ---------- */
function dxPdfLib(){
  var lib = window.pdfjsLib || window['pdfjs-dist/build/pdf'];
  if (!lib) throw new Error(anT('No se ha podido cargar el lector de PDF.'));
  if (!dxPdfLib.ok){
    var w = window.pdfjsWorker || window['pdfjs-dist/build/pdf.worker'];
    if (w) window.pdfjsWorker = w;
    try { lib.GlobalWorkerOptions.workerSrc = 'pdf.worker.js'; } catch(e){}
    dxPdfLib.ok = true;
  }
  return lib;
}
function dxTick(){ return new Promise(function(r){ setTimeout(r, 0); }); }

/* 1) Extraer fragmentos de texto con posición, tamaño y formato */
async function dxPdfExtract(buf){
  var lib = dxPdfLib(), tarea, doc;
  try {
    tarea = lib.getDocument({data: new Uint8Array(buf), isEvalSupported: false, verbosity: 0, disableFontFace: true, useSystemFonts: false, useWasm: false, useWorkerFetch: false, fontExtraProperties: true});
    doc = await tarea.promise;
  } catch(e){
    if (tarea) try { tarea.destroy(); } catch(x){}
    if (e && e.name === 'PasswordException') throw new Error(anT('Ese PDF está protegido con contraseña; no se puede leer.'));
    throw new Error(anT('No se ha podido leer ese PDF (¿está dañado?).'));
  }
  if (doc.numPages > 400){ var np = doc.numPages; try { tarea.destroy(); } catch(x){} throw new Error(anT('El PDF tiene demasiadas páginas ({n}). El máximo es 400.', {n: np})); }
  var pages = [], n;
  for (n = 1; n <= doc.numPages; n++){
    anDrop(anM('Leyendo el PDF… página {n} de {total}', {n: n, total: doc.numPages}));
    await dxTick();
    var pg = await doc.getPage(n), vp = pg.getViewport({scale: 1}), tc = await pg.getTextContent();
    try { await pg.getOperatorList(); } catch(e){}
    var cache = {}, items = [];
    tc.items.forEach(function(it){
      if (typeof it.str !== 'string') return;
      var tr = lib.Util.transform(vp.transform, it.transform);
      var fs = Math.hypot(tr[2], tr[3]) || Math.hypot(tr[0], tr[1]) || 10;
      var f = cache[it.fontName];
      if (!f){
        f = {b: false, i: false};
        try {
          var o = pg.commonObjs.get(it.fontName), nm = (o && o.name) || '';
          f.b = !!(o && o.bold) || /bold|black|heavy|semibold|demi/i.test(nm);
          f.i = !!(o && o.italic) || /italic|oblique/i.test(nm);
        } catch(e){}
        cache[it.fontName] = f;
      }
      items.push({s: it.str, x: tr[4], y: tr[5], w: it.width || 0, fs: fs, b: f.b, i: f.i,
                  rot: Math.abs(tr[1]) > 0.3 * Math.abs(tr[0])});
    });
    pages.push({w: vp.width, h: vp.height, items: items});
    if (pg.cleanup) pg.cleanup();
  }
  try { await tarea.destroy(); } catch(e){}
  return pages;
}

/* 2) Fragmentos → líneas con celdas (huecos grandes = columnas de tabla) */
function dxEsc(s){ return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function dxRunsHtml(runs){
  var out = '';
  runs.forEach(function(r){
    var m = /^(\s*)([\s\S]*?)(\s*)$/.exec(r.t), core = m[2];
    if (!core){ out += dxEsc(r.t); return; }
    var h = dxEsc(core);
    if (r.i) h = '<i>' + h + '</i>';
    if (r.b) h = '<b>' + h + '</b>';
    out += m[1] + h + m[3];
  });
  return out.replace(/<\/b>(\s*)<b>/g, '$1').replace(/<\/i>(\s*)<i>/g, '$1');
}
function dxPdfLines(pg, pi, st){
  var its = [];
  pg.items.forEach(function(r){ if (r.rot){ if (r.s.trim()) st.rotated += 1; } else its.push(r); });
  its.sort(function(a, b){ return (a.y - b.y) || (a.x - b.x); });
  var rows = [], cur = null;
  its.forEach(function(r){
    if (cur && Math.abs(r.y - cur.y) <= Math.max(2, 0.4 * Math.max(r.fs, cur.fs))) cur.items.push(r);
    else { cur = {y: r.y, fs: r.fs, items: [r]}; rows.push(cur); }
  });
  var lines = [];
  rows.forEach(function(row){
    row.items.sort(function(a, b){ return a.x - b.x; });
    var cells = [], c = null, pend = false;
    row.items.forEach(function(r){
      if (!r.s.trim()){ if (c) pend = true; return; }
      var gap = c ? r.x - c.x2 : 0;
      if (!c || gap > 1.8 * r.fs){ c = {x: r.x, x2: r.x + r.w, runs: [], text: ''}; cells.push(c); pend = false; }
      else if ((gap > 0.15 * r.fs || pend) && !/\s$/.test(c.text) && !/^\s/.test(r.s)){
        c.runs.push({t: ' ', b: c.runs.length ? c.runs[c.runs.length - 1].b : false, i: false}); c.text += ' ';
      }
      pend = false;
      var last = c.runs[c.runs.length - 1];
      if (last && last.b === r.b && last.i === r.i) last.t += r.s; else c.runs.push({t: r.s, b: r.b, i: r.i});
      c.text += r.s; c.x2 = Math.max(c.x2, r.x + r.w); c.fs = r.fs;
    });
    if (!cells.length) return;
    var chars = 0, fsw = {}, bold = true, any = false;
    cells.forEach(function(cl){
      cl.runs.forEach(function(r){
        var k = r.t.replace(/\s/g, '').length; if (!k) return;
        chars += k; any = true; if (!r.b) bold = false;
      });
    });
    row.items.forEach(function(r){ var k = r.s.replace(/\s/g, '').length; if (k){ var key = Math.round(r.fs * 2) / 2; fsw[key] = (fsw[key] || 0) + k; } });
    var fs = 0, best = -1; Object.keys(fsw).forEach(function(k){ if (fsw[k] > best){ best = fsw[k]; fs = +k; } });
    var text = cells.map(function(cl){ return cl.text.replace(/\s+/g, ' ').trim(); }).join('  ');
    lines.push({y: row.y, x0: cells[0].x, x1: cells[cells.length - 1].x2, fs: fs || 10, cells: cells, chars: chars,
                bold: any && bold, text: text, pi: pi, ph: pg.h, pw: pg.w});
  });
  return lines;
}

/* 3) Cabeceras, pies y números de página repetidos */
function dxHFKey(t){ return t.toLowerCase().replace(/\d+/g, '#').replace(/\s+/g, ' ').trim(); }
var DX_PAGENUM = /^(p[áa]g(ina)?\.?\s*)?[-–]?\s*\d{1,4}\s*[-–]?(\s*(de|\/)\s*\d{1,4})?$/i;
function dxDropHF(pageLines, st){
  var np = pageLines.length, count = {}, zone = function(l){ return (l.y < 0.09 * l.ph) ? 't' : (l.y > 0.91 * l.ph ? 'b' : ''); };
  pageLines.forEach(function(ls){
    var seen = {};
    ls.forEach(function(l){ if (zone(l)){ var k = dxHFKey(l.text); if (k && !seen[k]){ seen[k] = 1; count[k] = (count[k] || 0) + 1; } } });
  });
  var need = Math.max(2, Math.ceil(0.6 * np)), removed = [];
  return pageLines.map(function(ls){
    return ls.filter(function(l){
      var z = zone(l); if (!z) return true;
      var k = dxHFKey(l.text);
      var kill = DX_PAGENUM.test(l.text.trim()) || (np >= 2 && count[k] >= need);
      if (kill){ st.hf += 1; if (removed.length < 4 && removed.indexOf(l.text) < 0 && !DX_PAGENUM.test(l.text.trim())) removed.push(l.text); }
      return !kill;
    });
  }).concat([removed]);
}

/* 4) Líneas → bloques (párrafos, listas, tablas) */
var DX_BUL = /^((?:<[^>]+>)*)([•●◦▪■⁃∙·○▫]|[-–—*])(?:<\/[^>]+>)*\s+(?=\S)/;
var DX_NUM = /^((?:<[^>]+>)*)(\(?(\d{1,3}|[a-z]|[A-Z](?=\)))[.)])(?:<\/[^>]+>)*\s+(?=\S)/;
var DX_MULTI = /^\d+(\.\d+)+\.?\s/;
function dxMode(arr, step){
  var m = {}, best = null, bc = 0;
  arr.forEach(function(v){ var k = Math.round(v / step) * step; m[k] = (m[k] || 0) + 1; if (m[k] > bc){ bc = m[k]; best = k; } });
  return best;
}
function dxPdfBuild(pages, opt){
  var st = {rotated: 0, hf: 0, tables: 0, empty: 0};
  var pageLines = pages.map(function(pg, i){
    var ls = dxPdfLines(pg, i, st); if (!ls.length) st.empty += 1; return ls;
  });
  var removedTxt = [];
  if (opt.dropHF){ var res = dxDropHF(pageLines, st); removedTxt = res.pop(); pageLines = res; }
  var all = [];
  pageLines.forEach(function(ls, i){ ls.forEach(function(l, j){ l.pgStart = (j === 0); all.push(l); }); });
  var warns = [];
  if (!all.length) return {html: '', text: '', warns: warns, st: st};
  /* estadística del cuerpo */
  var fsW = {}; all.forEach(function(l){ var k = Math.round(l.fs * 2) / 2; fsW[k] = (fsW[k] || 0) + l.chars; });
  var fsBody = 11, bw = -1; Object.keys(fsW).forEach(function(k){ if (fsW[k] > bw){ bw = fsW[k]; fsBody = +k; } });
  var bodyL = all.filter(function(l){ return Math.abs(l.fs - fsBody) < 1 && l.cells.length === 1; });
  var L = dxMode((bodyL.length ? bodyL : all).map(function(l){ return l.x0; }), 2);
  var xs = (bodyL.length ? bodyL : all).filter(function(l){ return l.chars > 40; }).map(function(l){ return l.x1; }).sort(function(a, b){ return a - b; });
  var R = xs.length ? xs[Math.floor(0.9 * (xs.length - 1))] : Math.max.apply(null, all.map(function(l){ return l.x1; }));
  var dys = [];
  for (var i = 1; i < all.length; i++){ var d = all[i].y - all[i - 1].y; if (all[i].pi === all[i - 1].pi && d > 0.9 * fsBody && d < 2.4 * fsBody) dys.push(d); }
  dys.sort(function(a, b){ return a - b; });
  var lineH = dys.length ? dys[Math.floor(dys.length / 2)] : 1.2 * fsBody;
  var longL = bodyL.filter(function(l){ return l.chars >= 30; });
  var justified = longL.length > 3 && longL.filter(function(l){ return Math.abs(l.x1 - R) < 4; }).length / longL.length > 0.45;
  var cx = (L + R) / 2, width = Math.max(R - L, 50);

  /* tablas: filas consecutivas con varias celdas y columnas alineadas */
  var isRow = all.map(function(l){ return l.cells.length >= 2; });
  for (i = 1; i < all.length - 1; i++){
    if (!isRow[i] && isRow[i - 1] && isRow[i + 1] && all[i].cells.length === 1 && all[i].x0 > L + 2 && all[i].pi === all[i - 1].pi) isRow[i] = true;
  }
  var items = [], k = 0;
  while (k < all.length){
    if (!isRow[k]){ items.push({t: 'l', l: all[k]}); k++; continue; }
    var j = k;
    while (j + 1 < all.length && isRow[j + 1] && all[j + 1].pi === all[j].pi && all[j + 1].y - all[j].y <= 2.6 * Math.max(lineH, all[j].fs)) j++;
    while (j + 1 < all.length && !isRow[j + 1] && all[j + 1].cells.length === 1 && all[j + 1].pi === all[j].pi
           && all[j + 1].y - all[j].y <= 1.3 * lineH && all[j + 1].x0 > L + 2 && Math.abs(all[j + 1].fs - all[j].fs) < 0.8
           && all[j].cells.some(function(c){ return Math.abs(c.x - all[j + 1].x0) <= 10; })
           && (j + 2 >= all.length || all[j + 2].y - all[j + 1].y > 1.3 * lineH || all[j + 2].pi !== all[j + 1].pi)){
      var tl = all[j + 1], tc = all[j].cells.filter(function(c){ return Math.abs(c.x - tl.x0) <= 10; })[0];
      tc.runs.push({t: ' ', b: false, i: false}); tc.runs = tc.runs.concat(tl.cells[0].runs); tc.text += ' ' + tl.text; tc.x2 = Math.max(tc.x2, tl.x1);
      all[j + 1].merged = true; j++;
    }
    var grp = all.slice(k, j + 1).filter(function(l){ return !l.merged; }), cols = [];
    grp.forEach(function(l){ l.cells.forEach(function(c){
      var f = cols.filter(function(cc){ return Math.abs(cc.x - c.x) <= 10; })[0];
      if (f){ f.n++; f.x = (f.x * (f.n - 1) + c.x) / f.n; } else cols.push({x: c.x, n: 1});
    }); });
    cols.sort(function(a, b){ return a.x - b.x; });
    var multi = grp.filter(function(l){ return l.cells.length >= 2; }).length;
    if (grp.length >= 2 && cols.length >= 2 && multi >= 2){ items.push({t: 't', rows: grp, cols: cols}); st.tables += 1; }
    else grp.forEach(function(l){ items.push({t: 'l', l: l}); });
    k = j + 1;
  }

  /* bloques */
  var blocks = [], cur = null, prev = null;
  function lineHtml(l){ return l.cells.map(function(c){ return dxRunsHtml(c.runs); }).join(' '); }
  function endsStop(t){ return /[.:;!?)»"”]$/.test(t.trim()); }
  function finish(){ cur = null; }
  items.forEach(function(it){
    if (it.t === 't'){ finish(); prev = null; blocks.push(it); return; }
    var l = it.l, html = lineHtml(l), text = l.text;
    var mb = DX_BUL.exec(html), mn = !mb && !DX_MULTI.test(text) && DX_NUM.exec(html);
    var big = l.fs >= fsBody * 1.12, headish = big || (l.bold && l.chars <= 120 && !/[.]$/.test(text.trim()));
    var center = (l.x0 > L + 0.06 * width) && Math.abs((l.x0 + l.x1) / 2 - cx) <= 0.035 * width + 3 && (l.x1 - l.x0) < 0.85 * width;
    var right = !center && l.x1 >= R - 3 && l.x0 > L + 0.45 * width && l.chars < 60;
    var align = center ? 'center' : (right ? 'right' : '');
    var dy = prev ? l.y - prev.y : 0, newPg = prev && l.pi !== prev.pi;
    var cont = false;
    if (cur && prev){
      if (cur.t === 'li'){
        cont = !mb && !mn && l.x0 > cur.x0 + 0.5 * fsBody && !newPg && dy <= 1.45 * lineH && !align;
      } else if (cur.t === 'p'){
        var para = !mb && !mn && !align && !cur.align && !headish === !cur.head;
        var gapOk = newPg ? (!endsStop(prev.text) && /^[a-záéíóúñü]/.test(text)) : (dy <= Math.max(1.45 * lineH, lineH + 0.6 * fsBody));
        var indentNew = !newPg && (l.x0 - L > 0.9 * fsBody) && (prev.x0 - L <= 0.9 * fsBody);
        var shortPrev = justified && !prev.cells[1] && (prev.x1 < R - 3.5 * fsBody) && !newPg;
        cont = para && gapOk && !indentNew && !shortPrev && (Math.abs(l.fs - prev.fs) < 0.8);
      }
    }
    if (cont){
      var last = cur.html;
      if (/[A-Za-zÁ-ÿ]-(<\/[bi]>)*$/.test(last) && /^(<[bi]>)*[a-záéíóúñü]/.test(html)){ cur.html = last.replace(/-((<\/[bi]>)*)$/, '$1') + html; cur.text = cur.text.replace(/-$/, '') + text; }
      else { cur.html = last + ' ' + html; cur.text += ' ' + text; }
      cur.y = l.y;
    } else {
      finish();
      if (mb || mn){
        var mk = mb || mn, ord = !!mn, body = html.replace(mk[0], mk[1]);
        var num = ord ? parseInt(mk[3], 10) : null, kind = ord && /^[a-zA-Z]$/.test(mk[3]) ? 'a' : '';
        cur = {t: 'li', ord: ord, kind: kind, num: num, html: body, text: text.replace(/^\(?[\w•●·–—*-]{1,3}[.)]?\s+/, ''), x0: l.x0, y: l.y};
        blocks.push(cur);
      } else {
        cur = {t: 'p', html: html, text: text, align: align, head: headish, x0: l.x0, y: l.y, big: big};
        blocks.push(cur);
      }
    }
    prev = l;
  });

  /* HTML y texto */
  var out = [], plain = [], li = null;
  function closeList(){ if (li){ out.push('</' + li + '>'); li = null; } }
  blocks.forEach(function(b){
    if (b.t === 'li'){
      var tag = b.ord ? 'ol' : 'ul';
      if (li !== tag){ closeList(); out.push('<' + tag + (b.ord && b.num && b.num !== 1 && !b.kind ? ' start="' + b.num + '"' : '') + (b.kind ? ' type="a"' : '') + '>'); li = tag; }
      out.push('<li>' + b.html + '</li>'); plain.push((b.ord ? (b.num || 1) + '. ' : '• ') + b.text); return;
    }
    closeList();
    if (b.t === 'p'){
      var h = b.html;
      if (b.head && !/^<b>/.test(h)) h = '<b>' + h + '</b>';
      out.push('<p' + (b.align ? ' style="text-align:' + b.align + '"' : '') + '>' + h + '</p>'); plain.push(b.text);
    } else {
      var cols = b.cols, tr = [], pl = [];
      b.rows.forEach(function(row){
        var cells = new Array(cols.length), spans = new Array(cols.length);
        row.cells.forEach(function(c){
          var ci = 0; cols.forEach(function(cc, idx){ if (cc.x <= c.x + 10) ci = idx; });
          var span = 1; cols.forEach(function(cc, idx){ if (idx > ci && cc.x > c.x + 10 && cc.x < c.x2 - 4) span = Math.max(span, idx - ci + 1); });
          var hh = dxRunsHtml(c.runs).trim();
          cells[ci] = cells[ci] ? cells[ci] + ' ' + hh : hh; spans[ci] = Math.max(spans[ci] || 1, span);
        });
        var tds = '', pt = [], skip = 0;
        for (var q = 0; q < cols.length; q++){
          if (skip > 0){ skip--; continue; }
          var sp = spans[q] || 1; if (sp > 1) skip = sp - 1;
          tds += '<td' + (sp > 1 ? ' colspan="' + sp + '"' : '') + '>' + (cells[q] || '') + '</td>';
          pt.push((cells[q] || '').replace(/<[^>]+>/g, ''));
        }
        tr.push('<tr>' + tds + '</tr>'); pl.push(pt.join('\t'));
      });
      out.push('<table><tbody>' + tr.join('') + '</tbody></table>'); plain.push(pl.join('\n'));
    }
  });
  closeList();
  /* avisos */
  if (st.rotated) warns.push(anN(st.rotated, 'Se ha omitido texto girado en los márgenes ({n} fragmento): suele ser una firma o un código lateral.', 'Se ha omitido texto girado en los márgenes ({n} fragmentos): suele ser una firma o un código lateral.'));
  if (st.hf) warns.push(anN(st.hf, 'Se han quitado {n} línea de número de página, cabecera o pie.', 'Se han quitado {n} líneas de número de página, cabecera o pie.'));
  if (st.empty) warns.push(anN(st.empty, '{n} página sin texto (imagen o escaneo): no se han podido leer.', '{n} páginas sin texto (imagen o escaneo): no se han podido leer.'));
  if (st.tables) warns.push(anN(st.tables, 'Se ha reconstruido {n} tabla a partir de la posición del texto: compruébalas.', 'Se ha reconstruido {n} tablas a partir de la posición del texto: compruébalas.'));
  return {html: out.join('\n'), text: plain.join('\n\n'), warns: warns, st: st};
}

async function dxLoadPdf(buf, name){
  var pages = await dxPdfExtract(buf);
  var chars = 0;
  pages.forEach(function(p){ p.items.forEach(function(r){ chars += r.s.replace(/\s/g, '').length; }); });
  if (chars < 15) throw new Error(anT('Este PDF no contiene texto (parece una imagen escaneada). Para leerlo haría falta un reconocimiento de caracteres (OCR), que esta herramienta no incluye.'));
  var cb = $('pdfHF');
  var built = dxPdfBuild(pages, {dropHF: !cb || cb.checked});
  if (!/\S/.test(built.text)) throw new Error(anT('No he encontrado texto legible en ese PDF.'));
  anOlvidar(); state.pdf = pages; state.raw = built.html; state.text = built.text; state.src = name;
  state.extra = built.warns.concat([anM('Los PDF se reconstruyen a partir de la posición del texto: revisa párrafos, listas y tablas antes de usarlos.')]);
  anDrop(anM('Documento cargado: {nombre}. Puedes cargar otro para sustituirlo.', {nombre: name}));
  render();
  toast(anT('PDF normalizado'));
}
if ($('pdfHF')) $('pdfHF').addEventListener('change', function(){
  if (!state.pdf) return;
  var built = dxPdfBuild(state.pdf, {dropHF: this.checked});
  state.raw = built.html; state.text = built.text;
  state.extra = built.warns.concat([anM('Los PDF se reconstruyen a partir de la posición del texto: revisa párrafos, listas y tablas antes de usarlos.')]);
  render();
});
