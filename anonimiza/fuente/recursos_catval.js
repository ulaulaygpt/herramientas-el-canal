/* ANONIMIZA · © 2026 Manuel Barrera Anglada · SPDX-License-Identifier: EUPL-1.2 */
/* ---------- Recursos compartidos por los perfiles catalán y valenciano. No es un perfil ni se ofrece en el selector.
   Ningún perfil depende del otro: cada uno parte de estos recursos y añade lo suyo.
   Lista inicial redactada por Claude: pendiente de revisión por persona competente en ambas lenguas administrativas. ---------- */
var AN_RECURSOS = AN_RECURSOS || {};
/* Suma campo a campo sin modificar el recurso compartido */
function anSuma(comun, propio){
  var r = {}, k;
  for (k in comun) r[k] = comun[k];
  for (k in propio) r[k] = !r.hasOwnProperty(k) ? propio[k] : (typeof r[k] === 'string' ? r[k] + ' ' + propio[k] : r[k].concat(propio[k]));
  return r;
}
AN_RECURSOS.catval = {
  cues: ['Senyora?|senyora?|SENYORA?|Senyoreta|senyoreta|Signat\\s*:|Sgt\\.\\s?:?|[Ee]n\\s+nom\\s+de|[Rr]epresentada?\\s+per|[Aa]poderad?a?t?\\s+(?:(?:[Dd]on|[Ss]enyora?|Sr\\.|Sra\\.)\\s+)?|[Ee]l\\s+licitador|[Ll]a\\s+licitadora|[Aa]djudicatari|[Ii]nteressada?t?\\s*:|[Nn]om\\s*:|[Cc]ognoms\\s*:|[Nn]om\\s+i\\s+cognoms\\s*:|[Tt]itular\\s*:|[Aa]dreçat\\s+a|[Pp]residenta?\\s*:|[Ss]ecretàri[ao]?a?\\s*:|[Cc]ontractista\\s*:'],
  /* «En» y «Na» solo anuncian una persona si les sigue un nombre de pila conocido */
  debiles: ['En|Na|EN|NA'],
  sinDebil: ['SANTIAGO'],
  nombres: 'joan josep jordi pere marc pau oriol arnau pol biel nil jan roger guillem ferran xavier francesc enric lluis miquel antoni vicent ximo quim carles albert andreu bernat blai climent didac esteve eudald genis gerard gil ignasi isidre jaume joaquim llorenc manel marti mateu narcis oleguer raimon ricard sergi toni vicenc maria montserrat nuria merce meritxell laia aina marta anna carme dolors roser rosa neus gemma jordina judith ariadna berta elisabet empar francesca immaculada isabel joana julia lluisa magdalena margalida mireia monica ona paula queralt remei silvia sonia teresa txell vinyet vicenta consol encarna angels assumpcio',
  particulas: ['del', 'dels', 'i', 'les'],
  cuesMin: ['[Ss]enyora?(?=\\s)|[Nn]om(?:\\s+i\\s+cognoms)?\\s*:|[Cc]ognoms\\s*:'],
  finMin: 'COMPAREIX PRESENTA DECLARA SIGNA SOLICITA MANIFESTA EXPOSA APORTA AMB NO PER HA HAN VA VAN ES SON',
  roles: ['[Ii]nteressa(?:t|da)|[Ss]ol·licitant|[Rr]ecurrent|[Rr]eclamant|[Aa]djudicatari[a]?|[Tt]itular|[Pp]ersona\\s+(?:interessada|sol·licitant)'],
  copulas: ['és'],
  nopersona: 'AJUNTAMENT DIPUTACIO CONSELLERIA FUNCIONARI FUNCIONARIA PERSONAL LABORAL SERVEI ENTITAT SOCIETAT ASSOCIACIO FUNDACIO UNIVERSITAT GENERALITAT',
  viasMin: ['carrer|avinguda|plaça|passeig|camí|carretera|ronda|rambla|passatge'],
  ctxDir: ['domicili(?:\\s+a)?|adreça|viu\\s+a|resideix\\s+a'],
  separadores: ['i'],
  campos: {completo: 'nom\\s+i\\s+cognoms|cognoms\\s+i\\s+nom', apellido: '(?:(?:primer|segon)\\s+)?cognoms?', nombre: 'nom'},
  unidades: ['dies|dia|mesos|anys?|hores|actuacions|ofertes|de\\s+(?:gener|febrer|mar[çc]|abril|maig|juny|juliol|agost|setembre|octubre|novembre|desembre)'],
  noDir: 'IMPORT IMPORTE PRESSUPOST COST PREU PUJA PUGEN COSTARA ES SON SERA PER AMB SENSE OBRES OBRA LOT TERMINI CONTRACTE IVA TOTAL DATA ANUALS DOTARA VACANT',
  noper: ['CATALUNYA', 'VALENCIA', 'BALEARS', 'GENERALITAT', 'AJUNTAMENT', 'DIPUTACIO', 'CONSELLERIA', 'SERVEI', 'DEPARTAMENT', 'TRESORERIA', 'SECRETARIA', 'INTERVENCIO', 'GOVERN', 'LLEI', 'ORDRE', 'ARTICLE', 'PLEC', 'CONTRACTACIO', 'RESOLUCIO', 'EXPEDIENT', 'ANNEX', 'LOT'],
  stop: ['ELS', 'LES', 'UNS', 'UNES', 'AMB', 'PER', 'DELS', 'I', 'ALS', 'SEGONS', 'DESPRES', 'ABANS', 'EN', 'NA', 'SENYOR', 'SENYORA', 'SIGNAT', 'AHIR', 'AVUI', 'SOCIETAT', 'ENTITAT', 'ADJUDICATARI', 'ADJUDICATARIA', 'LICITADOR', 'LICITADORA', 'CONTRACTE', 'OFERTA'],
  lugar: ['UNIVERSITAT', 'COL·LEGI', 'ESCOLA', 'CARRER', 'PLACA', 'AVINGUDA', 'PASSEIG', 'CAMI', 'BARRI', 'PONT', 'ESTACIO', 'FUNDACIO', 'ASSOCIACIO', 'MERCAT', 'PAVELLO', 'ESGLESIA', 'CONFRARIA', 'SANT', 'CIUTAT', 'RAMBLA', 'TRAVESSERA', 'PARC', 'BIBLIOTECA', 'MUSEU'],
  corte: ['PRESENTA', 'PRESENTEN', 'COMPAREIX', 'COMPAREIXEN', 'DECLARA', 'DECLAREN', 'SOL·LICITA', 'SOL·LICITEN', 'SIGNA', 'SIGNEN', 'MANIFESTA', 'EXPOSA', 'HA', 'HAN', 'VA', 'VAN', 'AMB'],
  comunes: ['CAMP', 'FONT', 'SERRA', 'PUIG', 'PONS', 'VILA', 'MAS', 'RIUS', 'ROCA', 'COSTA', 'BLANC', 'BOSCH', 'MORA', 'PRAT', 'VALLS', 'SALA', 'TORRE', 'TORRES', 'ROSA', 'FERRER', 'SOLER', 'COLOM'],
  determinantes: ['el', 'la', 'els', 'les', 'un', 'una', 'uns', 'unes', 'del', 'dels', 'al', 'als', 'aquest', 'aquesta', 'este', 'esta'],
  rol: ['PRESIDENT', 'PRESIDENTA', 'SECRETARI', 'SECRETARIA', 'ALCALDE', 'ALCALDESSA', 'INTERVENTOR', 'TRESORER', 'DIRECTOR', 'DIRECTORA', 'CAP', 'SIGNAT', 'TECNIC', 'VOCAL', 'INTERESSAT', 'INTERESSADA', 'ATENTAMENT', 'DOMICILI', 'NOM', 'DATA', 'ASSUMPTE'],
  entidades: ['Ajuntament', 'AJUNTAMENT', '[Mm]unicipi', '[Cc]iutat', '[Pp]rovíncia'],
  vias: ['[Cc]arrer|CARRER|[Aa]vinguda|AVINGUDA|[Pp]laça|PLAÇA|Pl\\.|[Pp]asseig|PASSEIG|Pg\\.|[Cc]amí|[Cc]arretera|[Rr]onda|[Rr]ambla|[Tt]ravessera|[Tt]ravessia|[Pp]assatge|Ptge\\.|[Bb]arri|[Pp]olígon|[Uu]rbanització'],
  sufijosDir: ['\\d{1,2}\\s?(?:r|n|t|è|a)(?![A-Za-zÀ-ÿ])|pis|porta|baixos|baix|àtic|entresòl|bloc|esquerra|esq\\.?|dreta'],
  refs: ['[Ee]xpedient|[Rr]eferència|[Rr]egistre(?:\\s+d[\'’]\\s?[Ee]ntrada|\\s+de\\s+[Ss]ortida)?|[Nn][º°o]\\.?\\s*(?:de\\s+)?(?:registre|sortida|assentament)|[Aa]ssentament|[Ss]ortida|[Oo]fici|[Nn]úmero\\s+d(?:e\\s+|[\'’]\\s?)(?:expedient|registre|entrada|sortida|assentament|ofici|protocol|resolució|decret)|(?<!Reial\\s)(?<!Legislatiu\\s)(?:Decret|Resolució)\\s+(?:n[º°o]\\.?|núm\\.?|número)'],
  formas: ['Societat\\s+(?:Limitada|Anònima|Cooperativa|Civil)(?:\\s+(?:Unipersonal|Professional))?|SCCL|S\\.?\\s?Coop\\.?\\s?(?:Catalana|Valenciana)'],
  firma: [/codi\s+(segur\s+de\s+)?verificació|verificable\s+a\b|verificar\s+(l[’']\s?)?(autenticitat|integritat)|signat\s+(electrònicament|digitalment)|signat\s+per\b|signatura\s+(electrònica|digital)|document\s+signat|segellat\s+electrònicament|segell\s+de\s+temps|empremta\s+digital|data\s+i\s+hora\s+de\s+(la\s+)?signatura|podeu\s+verificar|csv\s+de\s+verificació/.source],
  nss: [/[Ss]eguretat\s+[Ss]ocial|afiliació|[Cc]ol·legiada?t?/.source]
};
