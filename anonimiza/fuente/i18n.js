/* ANONIMIZA · © 2026 Manuel Barrera Anglada · SPDX-License-Identifier: EUPL-1.2 */
/* ---------- Idioma de la interfaz. La clave es el texto castellano: en «es» se devuelve tal cual ---------- */
var AN_IDIOMA = 'es';
/* AN_CLAVES, AN_TXT, AN_NOMBRE_IDIOMA y AN_LANG los genera construir.py a partir de idiomas/*.json */
/* La única preferencia que se recuerda: el identificador del idioma. Nada del documento. */
var AN_MEMORIA = 'anonimiza-idioma-v1';
function anRecuerda(id){ try { localStorage.setItem(AN_MEMORIA, id); } catch(e){} }
function anRecordado(){ try { var v = localStorage.getItem(AN_MEMORIA); return v && AN_NOMBRE_IDIOMA.hasOwnProperty(v) ? v : 'es'; } catch(e){ return 'es'; } }
function anT(k, p){
  var d = AN_TXT[AN_IDIOMA], s = (d && d.hasOwnProperty(k)) ? d[k] : k;
  return p ? s.replace(/\{(\w+)\}/g, function(a, n){ var v = p[n]; return typeof v === 'function' ? v() : v; }) : s;
}
/* Mensaje que se traduce en el momento de mostrarse */
function anM(k, p){ return {toString: function(){ return anT(k, p); }}; }
function anN(n, uno, varios){ return anM(n === 1 ? uno : varios, {n: n}); }
function anDrop(m){ var d = $('dropMsg'); d.__anm = m; d.textContent = String(m); }
/* Textos fijos de la página: se anotan una vez, antes de cargar ningún documento */
var AN_FIJOS = [];
function anRecogeEstatico(){
  var tw = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT, null), n;
  while ((n = tw.nextNode())){
    var pa = n.parentNode; if (!pa || /^(SCRIPT|STYLE|TEXTAREA)$/.test(pa.nodeName)) continue;
    var m = n.nodeValue.match(/^(\s*)([\s\S]*?)(\s*)$/);
    if (m[2] && AN_CLAVES.hasOwnProperty(m[2])) AN_FIJOS.push({n: n, k: m[2], a: m[1], z: m[3]});
  }
  Array.prototype.forEach.call(document.querySelectorAll('[aria-label],[placeholder],[title]'), function(el){
    ['aria-label', 'placeholder', 'title'].forEach(function(at){ var v = el.getAttribute(at); if (v && AN_CLAVES.hasOwnProperty(v)) AN_FIJOS.push({el: el, at: at, k: v}); });
  });
}
function anPintaEstatico(){
  AN_FIJOS.forEach(function(f){ if (f.el) f.el.setAttribute(f.at, anT(f.k)); else if (f.n.isConnected) f.n.nodeValue = f.a + anT(f.k) + f.z; });
}
