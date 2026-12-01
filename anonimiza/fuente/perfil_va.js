/* ANONIMIZA · © 2026 Manuel Barrera Anglada · SPDX-License-Identifier: EUPL-1.2 */
/* ---------- Perfil lingüístico autónomo: valencià. Se combina siempre DESPUÉS del castellano ----------
   Pendiente de revisión por persona competente. Las reglas propias de esta lengua se añaden aquí. */
var AN_PERFILES = AN_PERFILES || {};
AN_PERFILES.va = anSuma(AN_RECURSOS.catval, {
  nombres: 'amparo sento pepica boro',
  stop: ['HUI', 'AHIR', 'ESTA', 'ESTE'],
  refs: ['[Ee]ixida|[Rr]egistre\\s+d[\'’]\\s?[Ee]ixida|[Nn][º°o]\\.?\\s*(?:de\\s+)?eixida|[Nn]úmero\\s+d[\'’]\\s?eixida'],
  firma: [/podeu\s+comprovar|comprovar\s+(l[’']\s?)?(autenticitat|integritat)/.source]
});
