/* ANONIMIZA · © 2026 Manuel Barrera Anglada · SPDX-License-Identifier: EUPL-1.2 */
/* ---------- Perfil lingüístico: galego. Se combina siempre DESPUÉS del castellano (documentos mixtos) ----------
   Lista inicial redactada por Claude: pendiente de revisión por persona competente en gallego administrativo. */
var AN_PERFILES = AN_PERFILES || {};
AN_PERFILES.gl = {
  cues: ['Dona|Dna\\.|dona|dna\\.|Señor|Señora|señor|señora|Asdo\\.?\\s?:?|Asinado\\s*:|[Ee]n\\s+nome\\s+de|[Aa]poderad[oa]\\s+(?:(?:[Dd]on|[Dd]ona|D\\.|Dna\\.)\\s+)?|[Oo]\\s+licitador|[Aa]\\s+licitadora|[Aa]dxudicatari[oa]|[Nn]ome\\s*:|[Aa]pelidos\\s*:|[Nn]ome\\s+e\\s+apelidos\\s*:|[Dd]irixido\\s+a|[Pp]residenta\\s*:'],
  nombres: 'xoan xose xan brais iago anxo anton breixo roi uxio xurxo manoel martino lois xaime xulio henrique uxia iria sabela noa antia carme xoana maruxa aldara sabel anxela catuxa xiana tareixa xulia iolanda estevo bieito afonso paulo xacobe xabier',
  particulas: ['do', 'da', 'dos', 'das'],
  cuesMin: ['[Dd]ona(?=\\s)|[Dd]na\\.|[Ss]eñora?(?=\\s)|[Nn]ome(?:\\s+e\\s+apelidos)?\\s*:|[Aa]pelidos\\s*:'],
  finMin: 'ASINA COMPARECE PRESENTA SOLICITA MANIFESTA EXPON DECLARA APORTA CON NON PARA POLO POLA É SON',
  roles: ['[Ii]nteresad[oa]|[Ss]olicitante|[Rr]eclamante|[Rr]ecorrente|[Aa]dxudicatari[oa]|[Pp]ersoa\\s+(?:interesada|solicitante)'],
  copulas: ['é'],
  nopersona: 'CONCELLO DEPUTACION CONSELLERIA FUNCIONARIO PERSOAL SERVIZO ENTIDADE SOCIEDADE ASOCIACION UNIVERSIDADE XUNTA',
  viasMin: ['rúa|praza|estrada|camiño|travesía|rolda'],
  ctxDir: ['enderezo|domicilio\\s+en'],
  separadores: ['e'],
  campos: {completo: 'nome\\s+e\\s+apelidos|apelidos\\s+e\\s+nome', apellido: '(?:(?:primeiro|segundo)\\s+)?apelidos?', nombre: 'nome'},
  unidades: ['d[ií]as?|meses|anos?|horas?|actuaci[oó]ns|ofertas|de\\s+(?:xaneiro|febreiro|marzo|abril|maio|xu[ñn]o|xullo|agosto|setembro|outubro|novembro|decembro)'],
  noDir: 'IMPORTE ORZAMENTO CUSTO PREZO ASCENDE ASCENDEN CUSTARA É SON SERA POLO POLA CON SEN OBRAS OBRA LOTE PRAZO CONTRATO IVA TOTAL DATA',
  noper: ['GALICIA', 'XUNTA', 'CONCELLO', 'DEPUTACION', 'CONSELLERIA', 'SERVIZO', 'DEPARTAMENTO', 'TESOURERIA', 'GOBERNO', 'LEI', 'ORDE', 'ARTIGO', 'PREGO', 'CONTRATACION', 'RESOLUCION', 'EXPEDIENTE'],
  stop: ['O', 'OS', 'AS', 'NO', 'NA', 'NOS', 'NAS', 'DO', 'DA', 'DOS', 'DAS', 'UN', 'UNHA', 'POLO', 'POLA', 'CO', 'COA', 'DONA', 'DNA', 'SENOR', 'SENORA', 'ASINADO', 'SEGUNDO', 'ONTE', 'HOXE', 'ENTIDADE', 'SOCIEDADE', 'ADXUDICATARIO', 'ADXUDICATARIA', 'LICITADOR', 'LICITADORA'],
  lugar: ['UNIVERSIDADE', 'COLEXIO', 'ESCOLA', 'CPI', 'RUA', 'PRAZA', 'ESTRADA', 'ROLDA', 'BARRIO', 'AEROPORTO', 'PAVILLON', 'IGREXA', 'CONFRARIA', 'VIRXE', 'CIDADE', 'VILA'],
  corte: ['ASINA', 'ASINAN', 'COMPARECE', 'COMPARECEN', 'SOLICITA', 'SOLICITAN', 'MANIFESTA', 'EXPON', 'DECLARA', 'PRESENTA', 'PRESENTAN', 'CON'],
  comunes: ['CAMPO', 'SOUTO', 'REGO', 'OUTEIRO', 'CASTRO', 'PRADO', 'RIOS', 'FONTE', 'PEDRA', 'COUTO', 'PORTO', 'PAZOS', 'SEOANE'],
  determinantes: ['o', 'a', 'os', 'as', 'un', 'unha', 'do', 'da', 'dos', 'das', 'no', 'na', 'ao', 'este', 'esta', 'ese', 'esa'],
  rol: ['PRESIDENTE', 'PRESIDENTA', 'SECRETARIO', 'SECRETARIA', 'ALCALDE', 'ALCALDESA', 'INTERVENTOR', 'TESOUREIRO', 'DIRECTOR', 'DIRECTORA', 'XEFE', 'XEFA', 'ASINADO', 'TECNICO', 'VOGAL', 'INTERESADO', 'INTERESADA'],
  entidades: ['Concello', 'CONCELLO', '[Cc]idade', '[Pp]arroquia\\s+civil'],
  vias: ['Rúa|R\\/|Praza|Estrada|Camiño|Travesía|Rolda|Lugar\\s+de|Barrio'],
  sufijosDir: ['\\d{1,2}\\s?[º°ª]\\s?(?:esquerda|dereita|esq\\.?)|andar|porta|soto|baixo|esquerda|esq\\.?|dereita'],
  refs: ['[Rr]existro(?:\\s+de)?(?:\\s+(?:[Ee]ntrada|[Ss]aída))?|[Nn][º°o]\\.?\\s*(?:de\\s+)?(?:rexistro|saída|asento)|[Aa]sento|[Ss]aída|[Nn]úmero\\s+de\\s+(?:expediente|rexistro|entrada|saída|asento|oficio|protocolo|resolución|decreto)|(?<!Real\\s)(?<!Lexislativo\\s)(?:Decreto|Resolución)\\s+(?:n[º°o]\\.?|núm\\.?|número)'],
  formas: ['Sociedade\\s+(?:Limitada|Anónima|Cooperativa|Civil)(?:\\s+(?:Unipersonal|Profesional))?|S\\.?\\s?Coop\\.?\\s?Galega'],
  firma: [/código\s+(seguro\s+de\s+)?verificación|verificable\s+en|verificar\s+(a\s+)?(autenticidade|integridade)|asinado\s+(electronicamente|dixitalmente)|asinado\s+por\b|sinatura\s+(electrónica|dixital)|documento\s+asinado|selado\s+electronicamente|selo\s+de\s+tempo|impresión\s+dixital|data\s+e\s+hora\s+de\s+sinatura|pode\s+verificar|csv\s+de\s+verificación/.source],
  nss: [/[Ss]eguridade\s+[Ss]ocial|[Cc]olexiad[oa]/.source]
};
