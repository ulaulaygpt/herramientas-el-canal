/* ANONIMIZA · © 2026 Manuel Barrera Anglada · SPDX-License-Identifier: EUPL-1.2 */
/* ---------- Perfil lingüístico autónomo: occitano, variedad aranesa. Se combina siempre DESPUÉS del castellano ----------
   No deriva del perfil catalán. Vocabulario redactado por Claude a partir de documentos administrativos en aranés
   (Conselh Generau d'Aran). SIN revisión por persona competente en aranés. */
var AN_PERFILES = AN_PERFILES || {};
AN_PERFILES.oc = {
  cues: ['Senhora?|senhora?|SENHORA?|Senhoreta|senhoreta|Signat\\s*:|Sgt\\.\\s?:?|[Ee]n\\s+n[oò]m\\s+de|[Rr]epresentad?a?t?\\s+per|[Aa]poderad?a?t?\\s+(?:(?:[Ss]enhora?|Sr\\.|Sra\\.)\\s+)?|[Ee]th\\s+licitador|[Ee]ra\\s+licitadora|[Aa]djudicatari|[Ii]nteressa(?:t|da)\\s*:|[Ss]ollicitanta?\\s*:|N[oòÒO]m\\s*:|N[ÒO]M\\s*:|[Cc]ogn[oò]ms\\s*:|COGN[ÒO]MS\\s*:|[Nn][oò]m\\s+e\\s+cogn[oò]ms\\s*:|[Tt]itular\\s*:|[Aa]dreçat\\s+a|[Pp]resident[a]?\\s*:|[Ss]ecretari[ao]?\\s*:|[Ss]indic[a]?\\s*:|[Cc]ontractista\\s*:'],
  nombres: 'joan joana josep jusep jordi peir pau miqueu frances francesa carles guilhem bertran arnau ramon antoni antonia andreu maria montserrat marta anna carme dolors roser rosa neus xavier francisco enric lluis amadeu aran aneu eloi estel mireia laia joaquim jaume manel marti mateu ricard sergi toni berta elisabet isabel julia margalida monica paula silvia sonia teresa arties casimiro jusepa margarida',
  particulas: ['der', 'dera', 'deth', 'des', 'e'],
  separadores: ['e'],
  cuesMin: ['[Ss]enhora?(?=\\s)|[Nn][oò]m(?:\\s+e\\s+cogn[oò]ms)?\\s*:|[Cc]ogn[oò]ms\\s*:'],
  finMin: 'COMPAREISH PRESENTE PRESENTA DECLARE DECLARA SIGNE SIGNA SOLLICITE SOLLICITA MANIFESTE EXPAUSE APORTE DAMB NON PER A AN EI SON',
  roles: ['[Ii]nteressa(?:t|da)|[Ss]ollicitanta?|[Rr]ecorrent|[Rr]eclamant|[Aa]djudicatari[a]?|[Tt]itular|[Pp]ersona\\s+(?:interessada|sollicitanta)'],
  copulas: ['ei'],
  nopersona: 'AJUNTAMENT CONSELH GENERAU DEPARTAMENT FONCIONARI FONCIONARIA PERSONAU SERVICI SERVICIS ENTITAT SOCIETAT ASSOCIACION FUNDACION UNIVERSITAT GENERALITAT ARAN CONTRACTE SUBMINISTRAMENT PROJECTE',
  campos: {completo: 'n[oò]m\\s+e\\s+cogn[oò]ms|cogn[oò]ms\\s+e\\s+n[oò]m', apellido: '(?:(?:prum[eè]r|dusau|segon)\\s+)?cogn[oò]ms?', nombre: 'n[oò]m'},
  unidades: ['dies|dia|mesi|m[eè]si|ans?|ores|actuacions|of[eè]rtes|(?:de\\s+|d[\'’]\\s?)(?:g[eè]r|hereu[eè]r|març|abriu|mai|junh|junhs[eè]ga|juri[oò]l|agost|seteme|octobre|noveme|deseme)'],
  noDir: 'IMPORT PRESSUPOST COST PRETZ ES SON SERA SERAN ENTA PER DAMB SENSE TRABALHS OBRES OBRA CONTRACTE TERMINI TERME IVA TOTAL DATA',
  noper: ['ARAN', 'CATALONHA', 'GENERALITAT', 'CONSELH', 'GENERAU', 'AJUNTAMENT', 'DEPARTAMENT', 'SECRETARIA', 'INTERVENCION', 'GOVERN', 'LEI', 'ORDENANCA', 'ARTICLE', 'CONTRACTE', 'RESOLUCION', 'EXPEDIENT', 'ANNEX', 'LOT', 'VIELHA'],
  stop: ['ERA', 'ETH', 'ER', 'ES', 'UA', 'UN', 'UES', 'UNS', 'DAMB', 'PER', 'PETH', 'PERA', 'DETH', 'DERA', 'DER', 'DES', 'E', 'ATH', 'ARA', 'SEGONTES', 'DEMPUS', 'ABANTES', 'SENHOR', 'SENHORA', 'SIGNAT', 'AUE', 'ENTA', 'ENA', 'ENES', 'EN', 'SOCIETAT', 'ENTITAT', 'ADJUDICATARI', 'ADJUDICATARIA', 'LICITADOR', 'LICITADORA', 'CONTRACTE', 'OFERTA'],
  lugar: ['UNIVERSITAT', 'COLLEGI', 'ESCOLA', 'CARRER', 'PLACA', 'AVENGUDA', 'PASSEG', 'CAMIN', 'BARRI', 'PONT', 'ESTACION', 'FUNDACION', 'ASSOCIACION', 'MERCAT', 'GLEISA', 'SANT', 'SANTA', 'VAL', 'PARC', 'BIBLIOTECA', 'MUSEU', 'ESPITAU'],
  corte: ['PRESENTE', 'PRESENTA', 'COMPAREISH', 'COMPAREISHEN', 'DECLARE', 'DECLAREN', 'SOLLICITE', 'SOLLICITEN', 'SIGNE', 'SIGNEN', 'MANIFESTE', 'EXPAUSE', 'A', 'AN', 'DAMB'],
  comunes: ['CAMP', 'FONT', 'SERRA', 'PUEI', 'PONS', 'VILA', 'ROCA', 'COSTA', 'BLANC', 'MORA', 'PRAT', 'SALA', 'TORRE', 'ROSA', 'PORTA'],
  determinantes: ['eth', 'era', 'er', 'es', 'un', 'ua', 'deth', 'dera', 'ath', 'ara', 'aguest', 'aguesta'],
  rol: ['PRESIDENT', 'PRESIDENTA', 'SECRETARI', 'SECRETARIA', 'SINDIC', 'SINDICA', 'CONSELHER', 'CONSELHERA', 'INTERVENTOR', 'TRESORER', 'DIRECTOR', 'DIRECTORA', 'CAP', 'SIGNAT', 'TECNIC', 'VOCAL', 'INTERESSAT', 'INTERESSADA', 'ATENTAMENTS', 'DOMICILI', 'NOM', 'DATA', 'AHER'],
  entidades: ['Ajuntament', 'AJUNTAMENT', '[Mm]unicipi', '[Vv]ila'],
  vias: ['[Cc]arrèr|CARRÈR|[Aa]venguda|AVENGUDA|[Pp]laça|PLAÇA|Pl\\.|[Pp]asseg|PASSEG|[Cc]amin|CAMIN|[Cc]arretèra|CARRETÈRA|[Bb]arri|[Pp]oligòn|[Uu]rbanizacion'],
  viasMin: ['carrèr|avenguda|plaça|passeg|camin|carretèra'],
  ctxDir: ['domicili(?:\\s+en)?|adreça|direccion|viu\\s+en|residís\\s+en'],
  sufijosDir: ['\\d{1,2}\\s?(?:er|au|n|ar)(?![A-Za-zÀ-ÿ])|pis|planta|pòrta|baishi|baishos|atic|blòc|esquèrra|dreta'],
  refs: ['[Ee]xpedient(?:\\s+num[eè]ro)?|[Rr]eferéncia|[Rr]egistre(?:\\s+d[\'’]\\s?entrada|\\s+de\\s+gessuda)?|[Nn](?:um\\.|úm\\.|[º°o])\\s*(?:de\\s+)?(?:registre|expedient|gessuda)|[Oo]fici|[Nn]umèro\\s+d(?:e\\s+|[\'’]\\s?)(?:expedient|registre|entrada|gessuda|resolucion|decrèt)|(?:Decrèt|Resolucion)\\s+(?:n[º°o]\\.?|num\\.?|numèro)'],
  formas: ['Societat\\s+(?:Limitada|Anonima|Cooperativa|Civila?)(?:\\s+(?:Unipersonau|Professionau))?'],
  firma: [/còdi\s+(segur\s+de\s+)?verificacion|verificar\s+(era\s+)?(autenticitat|integritat)|signat\s+(electronicament|digitaument)|signat\s+per\b|signatura\s+(electronica|digitau)|document\s+signat|empremta\s+digitau|data\s+e\s+ora\s+dera\s+signatura|csv\s+de\s+verificacion/.source],
  nss: [/[Ss]eguretat\s+[Ss]ociau|afiliacion|[Cc]ollegiada?t?/.source]
};
