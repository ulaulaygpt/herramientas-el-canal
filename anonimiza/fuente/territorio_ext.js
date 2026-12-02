/* ANONIMIZA · © 2026 Manuel Barrera Anglada · SPDX-License-Identifier: EUPL-1.2 */
/* ---------- Identificadores territoriales adicionales: Reino Unido (gb), Estados Unidos (us) y Francia (fr) ----------
   Se activan solo para los perfiles que los declaran en AN_TERR (motor.js). Las comprobaciones siguen las reglas
   públicas de cada organismo (HMRC, SSA, INSEE); no validan que el número exista. Redactado por Claude, contrastado por GPT. */
function anLuhn(d){
  var s = 0, alt = false, i, n;
  for (i = d.length - 1; i >= 0; i--){ n = d.charCodeAt(i) - 48; if (alt){ n *= 2; if (n > 9) n -= 9; } s += n; alt = !alt; }
  return s % 10 === 0;
}
/* Clave del NIR: 97 - (los 13 primeros dígitos mod 97); en Córcega 2A y 2B cuentan como 19 y 18 */
function anNirOk(c13, clave){
  var t = c13.toUpperCase().replace('2A', '19').replace('2B', '18');
  if (!/^\d{13}$/.test(t)) return false;
  var r = 0, i; for (i = 0; i < 13; i++) r = (r * 10 + t.charCodeAt(i) - 48) % 97;
  return 97 - r === parseInt(clave, 10);
}
function anTerrExt(ids, cat, text, add){
  var m, re, antes = function(i, n){ return text.slice(Math.max(0, i - n), i); }, tiene = function(g){ return ids.indexOf(g) >= 0; };
  if (cat === 'otroid'){
    if (tiene('gb')){
      var cueNi = /(?:national\s+insurance|\bNINO\b|\bNI\s*(?:no|number|num)\b|N\.I\.)[^\n]{0,24}$/i;
      re = /(?<![A-Za-z0-9])([A-Za-z]{2})[ \t-]?(\d{2})[ \t-]?(\d{2})[ \t-]?(\d{2})[ \t-]?([A-Da-d])(?![A-Za-z0-9])/g;
      while ((m = re.exec(text))){
        var p = m[1].toUpperCase(), valido = !/^(?:BG|GB|NK|KN|TN|NT|ZZ)$/.test(p) && !/[DFIQUV]/.test(p[0]) && !/[DFIOQUV]/.test(p[1]);
        if (valido || cueNi.test(antes(m.index, 40))) add(m.index, m.index + m[0].length, 'otroid', (m[1] + m[2] + m[3] + m[4] + m[5]).toUpperCase());
      }
      re = /(?<![A-Za-z0-9])GB[ \t]?(\d{3})[ \t]?(\d{4})[ \t]?(\d{2})(?![A-Za-z0-9])/g;
      while ((m = re.exec(text))) add(m.index, m.index + m[0].length, 'otroid', m[0].replace(/\s/g, '').toUpperCase());
    }
    if (tiene('us')){
      var cueSsn = /(?:\bSSN\b|\bSS#|social\s+security|taxpayer|\bTIN\b|\bITIN\b)[^\n]{0,24}$/i;
      re = /(?<![\d-])(\d{3})([ -])(\d{2})\2(\d{4})(?![\d-])/g;
      while ((m = re.exec(text))){
        var area = parseInt(m[1], 10), valido2 = area !== 0 && area !== 666 && area < 900 && m[3] !== '00' && m[4] !== '0000';
        var itin = /^9\d{2}$/.test(m[1]) && /^[7-9]\d$/.test(m[3]);
        if (valido2 || itin || cueSsn.test(antes(m.index, 40))) add(m.index, m.index + m[0].length, 'otroid', m[1] + m[3] + m[4]);
      }
      re = /(?<![\d-])(\d{2})-(\d{7})(?![\d-])/g;
      while ((m = re.exec(text))) if (/(?:\bEIN\b|employer\s+identification|tax\s+id|\bTIN\b)[^\n]{0,24}$/i.test(antes(m.index, 40))) add(m.index, m.index + m[0].length, 'otroid', m[1] + m[2]);
    }
    if (tiene('gb')){
      re = /(?:company\s+(?:registration\s+)?(?:no\.?|number)|registration\s+number|\bCRN\b)\s*:?\s*((?:[A-Z]{2})?\d{6,8})(?![A-Za-z0-9])/gi;
      while ((m = re.exec(text))){ var sc = m.index + m[0].length - m[1].length; add(sc, sc + m[1].length, 'otroid', m[1].toUpperCase()); }
    }
    if (tiene('fr')){
      re = /(?:\bBCE\b|\bKBO\b|\bBTW\b|\bTVA\b|n°\s*d['’]entreprise)[^\n\d]{0,14}((?:BE)?\s?0?\d{3,4}[ .]?\d{3}[ .]?\d{3})(?![\d])/gi;
      while ((m = re.exec(text))){ var sb = m.index + m[0].length - m[1].length; add(sb, sb + m[1].length, 'otroid', m[1].replace(/\D/g, '')); }
    }
    if (tiene('gb') || tiene('us')){
      re = /(?:passport|driving\s+licen[cs]e|driver'?s\s+licen[cs]e)\s*(?:no\.?|number|num\.?|#)?\s*:?\s*((?=[A-Z0-9]*\d)[A-Z0-9]{6,16})(?![A-Za-z0-9])/gi;
      while ((m = re.exec(text))){ var st = m.index + m[0].length - m[1].length; add(st, st + m[1].length, 'otroid', m[1].toUpperCase()); }
    }
    if (tiene('fr')){
      /* NIR: sexo, año, mes, departamento, comuna, orden y clave */
      re = /(?<![\dA-Za-z])([12])[ .]?(\d{2})[ .]?(0[1-9]|1[0-2]|[2-9]\d)[ .]?(\d{2}|2[AB])[ .]?(\d{3})[ .]?(\d{3})(?:[ .]?(\d{2}))?(?![\dA-Za-z])/g;
      var cueNir = /(?:s[ée]curit[ée]\s+sociale|\bNIR\b|\bINSEE\b|n°\s*de\s*s[ée]cu|\bsecu\b)[^\n]{0,24}$/i;
      while ((m = re.exec(text))){
        var c13 = m[1] + m[2] + m[3] + m[4] + m[5] + m[6], ok = m[7] ? anNirOk(c13, m[7]) : false;
        if (ok || (m[7] && cueNir.test(antes(m.index, 50)))) add(m.index, m.index + m[0].length, 'otroid', c13 + (m[7] || ''));
        else if (!m[7] && cueNir.test(antes(m.index, 50))) add(m.index, m.index + m[0].length, 'otroid', c13);
      }
      /* SIRET (14 cifras) y SIREN (9): con rótulo, o con suma de Luhn válida en el caso del SIRET */
      var cueSi = /(?:\bSIREN\b|\bSIRET\b|\bRCS\b|n°\s*d['’]entreprise|identifiant\s+SIRET)[^\n]{0,24}$/i;
      re = /(?<![\d])(\d{3})[ .]?(\d{3})[ .]?(\d{3})[ .]?(\d{5})(?![\d])/g;
      while ((m = re.exec(text))){
        var d14 = m[1] + m[2] + m[3] + m[4];
        if (cueSi.test(antes(m.index, 40)) || anLuhn(d14)) add(m.index, m.index + m[0].length, 'otroid', d14);
      }
      re = /(?<![\d.,])(\d{3})[ .]?(\d{3})[ .]?(\d{3})(?![\d])/g;
      while ((m = re.exec(text))){
        var d9 = m[1] + m[2] + m[3];
        if (cueSi.test(antes(m.index, 40))) add(m.index, m.index + m[0].length, 'otroid', d9);
      }
      re = /(?<![A-Za-z0-9])FR[ ]?(\d{2})[ ]?(\d{3})[ ]?(\d{3})[ ]?(\d{3})(?![A-Za-z0-9])/g;
      while ((m = re.exec(text))) add(m.index, m.index + m[0].length, 'otroid', m[0].replace(/\s/g, '').toUpperCase());
      re = /(?:passeport|carte\s+nationale\s+d['’]identit[ée]|\bCNI\b|permis\s+de\s+conduire)\s*(?:n°|no\.?|num[ée]ro|#)?\s*:?\s*((?=[A-Z0-9]*\d)[A-Z0-9]{8,14})(?![A-Za-z0-9])/gi;
      while ((m = re.exec(text))){ var st2 = m.index + m[0].length - m[1].length; add(st2, st2 + m[1].length, 'otroid', m[1].toUpperCase()); }
    }
  }
  if (cat === 'tel'){
    if (tiene('gb')){
      re = /(?<![\d.,])(?:(?:\+|00)44[ .\-]?(?:\(0\)[ .\-]?)?|0)(\d(?:[ .\-]?\d){8,9})(?![\d]|,\d)/g;
      while ((m = re.exec(text))){
        var dg = m[1].replace(/\D/g, '');
        if (dg.length === 10 && /^[1-37-9]/.test(dg)) add(m.index, m.index + m[0].length, 'tel', dg);
      }
    }
    if (tiene('us')){
      re = /(?<![\d.,-])(?:\+?1[ .\-]?)?(?:\(([2-9]\d{2})\)[ .\-]?|([2-9]\d{2})[ .\-])(\d{3})[ .\-](\d{4})(?![\d]|-\d)/g;
      while ((m = re.exec(text))) add(m.index, m.index + m[0].length, 'tel', (m[1] || m[2]) + m[3] + m[4]);
    }
    if (tiene('fr')){
      re = /(?<![\d.,])(?:(?:\+|00)33[ .\-]?(?:\(0\)[ .\-]?)?|0)([1-9](?:[ .\-]?\d{2}){4})(?![\d]|,\d)/g;
      while ((m = re.exec(text))) add(m.index, m.index + m[0].length, 'tel', m[1].replace(/\D/g, ''));
    }
  }
  if (cat === 'tel' && tiene('fr')){
    re = /(?<![\d.,])(?:\+|00)32[ .\-]?(?:\(0\)[ .\-]?)?(\d(?:[ .\-]?\d){7,8})(?![\d]|,\d)/g;
    while ((m = re.exec(text))) add(m.index, m.index + m[0].length, 'tel', m[1].replace(/\D/g, ''));
  }
  if (cat === 'matricula'){
    if (tiene('gb')){
      re = /(?<![A-Za-z0-9])[A-Z]{2}\d{2}[ ]?[A-Z]{3}(?![A-Za-z0-9])/g;
      while ((m = re.exec(text))) add(m.index, m.index + m[0].length, 'matricula', m[0].replace(/\s/g, ''));
    }
    if (tiene('fr')){
      re = /(?<![A-Za-z0-9])[A-Z]{2}-\d{3}-[A-Z]{2}(?![A-Za-z0-9])/g;
      while ((m = re.exec(text))) add(m.index, m.index + m[0].length, 'matricula', m[0]);
    }
  }
}
