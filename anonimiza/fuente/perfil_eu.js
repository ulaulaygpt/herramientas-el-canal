/* ANONIMIZA · © 2026 Manuel Barrera Anglada · SPDX-License-Identifier: EUPL-1.2 */
/* ---------- Perfil lingüístico: euskara. Se combina siempre DESPUÉS del castellano ----------
   Datos redactados por Claude a partir de su conocimiento general de la lengua, sin fuente léxica externa verificada.
   Pendiente de revisión por persona competente en euskera administrativo. */
var AN_PERFILES = AN_PERFILES || {};
AN_PERFILES.eu = {
  cues: ['Jn\\.|JN\\.|And\\.|Sin\\.\\s?:|[Ss]inatua\\s*:|SINATUA\\s*:|[Ii]zen[-\\s]abizenak\\s*:|[Ii]zena\\s*:|[Aa]bizenak\\s*:|[Ii]nteresduna\\s*:?|[Ee]sleipenduna\\s*:|[Aa]lkatea\\s*:|[Ii]dazkaria\\s*:|[Tt]itularra\\s*:|[Ll]izitatzailea\\s*:|[Ll]ehendakaria\\s*:|[Ee]skatzailea\\s*:|[Oo]rdezkaria\\s*:'],
  /* tratamientos detrás del nombre, con sus formas declinadas. «andrea» en minúscula es tratamiento;
     «Andrea» con mayúscula puede ser nombre y no se separa nunca del resto */
  pospuestos: ['jaun(?:a|ak|ari|aren|arekin|arentzat|arentzako|arengana|arengandik|az)?', 'andre(?:a|ak|ari|aren|arekin|arentzat|arentzako|arengana|arengandik|az)', 'jaun-andre(?:ak|ei|en|ekin)', 'JAUN(?:A|AK|ARI|AREN|AREKIN|ARENTZAT)', 'ANDRE(?:AK|ARI|AREN|AREKIN|ARENTZAT|A)'],
  /* formas con mayúscula que, al final de un nombre, son tratamiento (no se incluye «Andrea») */
  colas: ['JAUN', 'JAUNA', 'JAUNAK', 'JAUNARI', 'JAUNAREN', 'ANDREAK', 'ANDREARI', 'ANDREAREN'],
  /* declinación aplicable a personas, según la raíz acabe en vocal o en consonante */
  sufijosV: ['k', 'ri', 'ren', 'rekin', 'rentzat', 'rentzako', 'rentzakoa', 'rengan', 'rengana', 'rengandik', 'rengatik', 'renera', 'z', 'rik', 'rena', 'renak', 'renari', 'rekiko'],
  sufijosC: ['ek', 'i', 'en', 'ekin', 'entzat', 'entzako', 'entzakoa', 'engan', 'engana', 'engandik', 'engatik', 'enera', 'ez', 'ik', 'ena', 'enak', 'enari', 'ekiko'],
  nombres: 'aitor ane amaia ander aintzane ainara ainhoa alazne arantxa arantza asier beñat benat bittor edurne eider ekaitz eneko erlantz estibaliz gaizka garazi gorka haizea idoia igor iker ibon imanol inaki inigo iratxe irati irune itziar iulen izaskun izaro jagoba joana jokin jon jone josu josune julen kepa koldo leire maddi maialen maite maitane markel mikel miren nagore naia nahia naroa nekane nerea oier oihan oihana olatz onintza ortzi peru pello txomin unai uxue xabier xabi zigor ziortza zuhaitz zuriñe zurine joseba andoni garikoitz lierni lorea larraitz ihintza jaione goizane agurtzane begoña itxaso iratxo unax aimar oinatz',
  /* apellidos frecuentes: solo sirven para reconocer la raíz de una forma declinada */
  raices: 'agirre aldalur altuna ansorena aranburu arana arrieta arriola arruabarrena aizpurua azkue badiola barandiaran beitia bengoa elorza egia elizalde erkoreka etxaniz etxeberria etxebarria etxezarreta ezeiza garai garate garmendia goikoetxea goni gorostidi ibarbia ibargoien ibarra irigoien irazabal iriondo iturbe iturriaga iturriza larranaga larrea lasa lertxundi lizarraga lizaso loidi madariaga mendizabal mendia mugica mujika murua olabarria olaizola olano orbegozo ormaetxea ormazabal otegi otxoa sagarzazu salaberria sarasola sudupe tolosa ugalde uranga uriarte urkiola urrutia urteaga zabala zabaleta zubia zubiaurre zubizarreta zumeta zuazo arregi astigarraga azpiazu berasategi bilbao egaña egana errasti gabilondo imaz insausti iraola olazabal oiartzun ostolaza urkullu zarraoa apaolaza',
  particulas: ['eta'],
  campos: {completo: 'izen[-\\s]abizenak|izen\\s+eta\\s+abizenak|izen[-\\s]deiturak', apellido: '(?:(?:lehen(?:engo)?|bigarren|1\\.|2\\.)\\s+)?(?:abizen(?:a|ak)?|deitura(?:k)?)', nombre: 'izena'},
  unidades: ['euro[a-z]*|egun[a-z]*|hilabete[a-z]*|urte[a-z]*|ordu[a-z]*|metro[a-z]*'],
  noDir: 'EURO EUROKO ZENBATEKOA ZENBATEKO AURREKONTUA KOSTUA PREZIOA OBRAK OBRA DIRA DA DU DUTE EGINGO KONTRATUA GUZTIRA DATA',
  separadores: ['eta'],
  noper: ['EUSKADI', 'EUSKO', 'JAURLARITZA', 'JAURLARITZAK', 'UDALA', 'UDALAK', 'ALDUNDIA', 'ALDUNDIAK', 'ALDUNDIAREN', 'FORU', 'SAILA', 'ZERBITZUA', 'LEGEA', 'DEKRETUA', 'AGINDUA', 'ESPEDIENTEA', 'EBAZPENA', 'KONTRATUA', 'ARABA', 'BIZKAIA', 'GIPUZKOA', 'NAFARROA', 'BILBO', 'DONOSTIA', 'GASTEIZ'],
  stop: ['AND', 'JN', 'ETA', 'GAUR', 'ATZO', 'BIHAR', 'GERO', 'ONDOREN', 'ETXEKO', 'GURE', 'ZURE', 'BERE', 'HAU', 'HORI', 'HURA', 'AGIRIA', 'BAINA', 'ERE', 'EZ', 'BAI', 'JAUN', 'JAUNA', 'ANDRE', 'ENPRESA', 'ENPRESAK', 'ELKARTEA', 'SOZIETATEA'],
  lugar: ['UNIBERTSITATEA', 'ESKOLA', 'IKASTOLA', 'INSTITUTUA', 'OSPITALEA', 'ZENTROA', 'LIBURUTEGIA', 'MUSEOA', 'ANTZOKIA', 'PARKEA', 'PLAZA', 'KALEA', 'KALE', 'ETORBIDEA', 'ENPARANTZA', 'AUZOA', 'GELTOKIA', 'AIREPORTUA', 'ZUBIA', 'ELIZA', 'FUNDAZIOA'],
  corte: ['AND', 'JN', 'AURKEZTU', 'AURKEZTEN', 'SINATU', 'SINATZEN', 'ESKATU', 'ESKATZEN', 'ADIERAZI', 'DU', 'DUTE', 'DA', 'DIRA', 'ZAIO', 'BERTARATU'],
  comunes: ['ZUBIA', 'MENDIA', 'IBARRA', 'LARREA', 'ARANA', 'GARAI', 'EGIA', 'ITURRI', 'ETXE', 'HARRI', 'ZABALA', 'UGALDE', 'SAGASTI'],
  determinantes: [],
  rol: ['ALKATE', 'ALKATEA', 'IDAZKARI', 'IDAZKARIA', 'DIPUTATU', 'DIPUTATUA', 'ZINEGOTZI', 'ZINEGOTZIA', 'EPAILE', 'LEHENDAKARI', 'LEHENDAKARIA', 'ZUZENDARI', 'ZUZENDARIA', 'TEKNIKARI', 'TEKNIKARIA', 'INTERESDUN', 'INTERESDUNA', 'ESLEIPENDUNA', 'ESKATZAILEA', 'ORDEZKARIA', 'SINATUA', 'HELBIDEA', 'IZENA', 'DATA', 'GAIA', 'DIRUZAINA', 'KONTUHARTZAILEA', 'SAILBURU', 'SAILBURUA'],
  entidades: [],
  vias: ['Kale(?=\\s+[A-ZÁÉÍÓÚÑ])'],
  /* vías con el genérico detrás del nombre («Zumalakarregi kalea 23») */
  viasPos: ['[Kk]alea|KALEA|[Ee]torbidea|ETORBIDEA|[Pp]laza|PLAZA|[Ee]nparantza|ENPARANTZA|[Pp]asealekua|[Bb]idea|[Ee]rrepidea|[Aa]uzoa|AUZOA|[Ii]ndustrialdea|[Zz]umardia|[Kk]antoia'],
  sufijosDir: ['\\d{1,2}\\.?\\s?(?:ezkerra|eskuina|ezker|eskuin|ezk|esk|solairua)|solairua|atea|behea|ezk|esk|ezkerra|eskuina'],
  refs: ['[Ee]spediente(?:[-\\s]zenbakia|a)?|[Ee]rregistro(?:ko)?(?:[-\\s](?:sarrera|irteera))?(?:[-\\s]zenbakia)?|[Ss]arrera[-\\s]zenbakia|[Ii]rteera[-\\s]zenbakia|[Ee]rreferentzia|Zk\\.'],
  formas: ['Sozietate\\s+(?:Mugatua|Anonimoa)|Koop\\.\\s?Elk'],
  firma: [/egiaztatze[-\s]kode|egiaztapen[-\s]kode|elektronikoki\s+sinatu|sinadura\s+(elektroniko|digital)|dokumentu\s+sinatua|zigilu\s+elektroniko|denbora[-\s]zigilu|egiaztatu\s+(daiteke|ahal)/.source],
  nss: [/[Gg]izarte\s+[Ss]egurantza|[Ee]lkargokide/.source]
};
