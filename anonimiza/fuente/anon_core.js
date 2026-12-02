/* GENERADO a partir de perfil_es.js, perfil_gl.js, recursos_catval.js, perfil_ca.js, perfil_va.js, perfil_eu.js, perfil_oc.js, perfil_en.js, perfil_fr.js, territorio_es.js, territorio_ext.js, motor.js: no editar */
/* ANONIMIZA · © 2026 Manuel Barrera Anglada · SPDX-License-Identifier: EUPL-1.2 */
/* ---------- Perfil lingüístico: castellano. Solo datos; la lógica está en motor.js ---------- */
var AN_PERFILES = AN_PERFILES || {};
AN_PERFILES.es = {
  /* tratamientos y expresiones que anuncian un nombre */
  cues: ['D\\.\\s?ª?|D\\.ª|Dña\\.|Dª|Don|Doña|Se[ñn]ora?(?=\\s)|se[ñn]ora?(?=\\s)|SE[ÑN]ORA?(?=\\s)|Sr\\.|Sra\\.|Srta\\.|Fdo\\.?\\s?:?|[Rr]epresentad[oa]\\s+por|[Ee]n\\s+nombre\\s+de|[Aa]poderad[oa]\\s+(?:(?:Don|Doña|D\\.|Dña\\.)\\s+)?|[Ee]l\\s+licitador|[Ll]a\\s+licitadora|[Aa]djudicatari[oa]|[Ii]nteresad[oa]|[Nn]ombre\\s*:|[Aa]pellidos\\s*:|[Nn]ombre\\s+y\\s+apellidos\\s*:|[Tt]itular\\s*:|[Dd]irigido\\s+a|Atn\\.?\\s*:?|[Cc]ontratista\\s*:|[Pp]residente\\s*:|[Ss]ecretari[oa]\\s*:', 'don|doña|dña\\.', '(?:DON|DOÑA|DÑA\\.)(?=\\s+(?:\\p{Lu}\\.|\\p{Lu}{2}))'],
  /* «d.» en minúscula solo anuncia una persona si le sigue un nombre de pila conocido (evita apartados «d.») */
  debiles: ['d\\.'],
  /* palabras que, ante «d.», indican una enumeración y no una persona */
  enumera: ['apartado|letra|punto|ep[ií]grafe|anexo|cl[aá]usula|p[aá]rrafo|art[ií]culo|inciso|opci[oó]n|criterio|subapartado|base|norma'],
  /* tratamientos y rótulos tras los que se admite un nombre escrito en minúsculas */
  cuesMin: ['[Dd]on(?=\\s)|[Dd]o[ñn]a(?=\\s)|[Dd]\\.(?:\\s?ª)?|[Dd][ñn]a\\.|[Dd]\\.ª|[Ss]r\\.|[Ss]ra\\.|[Ss]e[ñn]ora?(?=\\s)|[Nn]ombre(?:\\s+y\\s+apellidos)?\\s*:|[Aa]pellidos\\s*:|[Tt]itular\\s*:|[Ii]nteresad[oa]\\s*:'],
  /* palabras que cierran un nombre en minúsculas */
  finMin: 'ACUDE ASISTE COMPARECE PRESENTA SOLICITA APORTA DECLARA MANIFIESTA EXPONE INTERPONE ALEGA FORMULA FIRMA ACREDITA RECIBE REMITE PIDE INFORMA CERTIFICA RECURRE RECLAMA ACEPTA RENUNCIA FIGURA CONSTA RESIDE VIVE ES SERA FUE HA HAN NO SI SE QUE CON SIN PARA POR EN AL BUENOS BUENAS DIAS MAYOR EDAD VECINO VECINA PROVISTO PROVISTA DOMICILIADO DOMICILIADA COMO NACIDO NACIDA QUIEN CUYO CUYA',
  /* rótulos que, seguidos de «es», dos puntos o coma, anuncian a una persona */
  roles: ['[Ii]nteresad[oa]|INTERESAD[OA]|[Ss]olicitante|[Rr]eclamante|[Rr]ecurrente|[Dd]enunciante|[Tt]itular|[Aa]djudicatari[oa]|[Rr]epresentante|[Pp]ersona\\s+(?:interesada|solicitante)'],
  copulas: ['es'],
  /* terminaciones habituales del vocabulario administrativo: ante la duda, candidato y no ocultación */
  terminaciones: ['mente|ci[oó]n|si[oó]n|dad|ado|ada|ido|ida|ante|ente|ible|able|oso|osa|ivo|iva|ario|aria'],
  /* palabras que descartan que la secuencia sea el nombre de una persona */
  nopersona: 'FUNCIONARIO FUNCIONARIA PERSONAL LABORAL FIJO CARRERA INTERINO INTERINA EVENTUAL CONSEJERIA MINISTERIO AYUNTAMIENTO DIPUTACION MANCOMUNIDAD ENTIDAD EMPRESA SOCIEDAD ASOCIACION FUNDACION UNIVERSIDAD DELEGACION AREA SERVICIO DIRECCION GENERAL AGENCIA INSTITUTO CONSORCIO COMUNIDAD COLEGIO PATRONATO ORGANISMO CORPORACION OFICINA UNIDAD NEGOCIADO SECCION DEPARTAMENTO GERENCIA TESORERIA SEGURIDAD SOCIAL HACIENDA PUBLICA ADMINISTRACION TRIBUNAL JUZGADO CAMARA SINDICATO PLATAFORMA GRUPO FEDERACION CONFEDERACION PROPIETARIOS VECINOS PLAZO FORMA PAGO OBJETO PRECIO OTROS CRITERIOS SOLVENCIA TECNICA ECONOMICA GARANTIA DOCUMENTACION ADMINISTRATIVO ADMINISTRATIVA AUXILIAR TECNICO MEDIO SUPERIOR PRINCIPAL ACTUAL ANTERIOR MISMO MISMA DOCUMENTO CERTIFICADO MEMORIA PROYECTO CONTRATO RECURSO REPOSICION SOLICITUD ESCRITO INFORME ALEGACIONES LICENCIA CONSTA SUMINISTRO SUMINISTROS PLIEGO PLIEGOS OBRA OBRAS',
  /* nombres de pila (sin tildes) */
  nombres: 'antonio manuel jose francisco david juan javier jesus daniel carlos miguel alejandro rafael pedro angel pablo sergio fernando luis jorge alberto alvaro diego adrian ivan ruben raul oscar enrique ramon vicente andres joaquin santiago eduardo victor roberto jaime mario ignacio marcos hugo gonzalo julian tomas guillermo felix gabriel nicolas rodrigo lucas martin samuel cristian benito emilio agustin gregorio lorenzo ricardo salvador mateo leonardo maria ana isabel laura cristina marta lucia elena paula sara patricia raquel beatriz rocio monica silvia sonia alicia irene andrea angela natalia eva nuria teresa concepcion josefa francisca antonia dolores juana manuela rosario yolanda susana esther julia noelia lorena miriam marina claudia inmaculada encarnacion margarita ines aurora begona belen carolina veronica lidia olga ainhoa adela amelia cecilia clara diana emilia eugenia gloria alfonso amador baltasar bartolome cayetano celestino cesar damian domingo eloy ernesto esteban eugenio fabian faustino fermin florencio gerardo german gines hector horacio ismael isidro jeronimo leandro leopoldo lucio marino matias maximo moises narciso nestor nicanor octavio patricio placido prudencio remigio renato reyes saturnino sebastian severiano silvestre simon tadeo teodoro timoteo valentin venancio xavier yago zacarias',
  /* partículas dentro de un nombre (minúsculas; el motor admite también la forma en mayúsculas) */
  particulas: ['de', 'del', 'la', 'las', 'los', 'y', 'i', 'e', 'da', 'das', 'do', 'dos', 'di', 'van', 'von', 'der', 'den'],
  separadores: ['y', 'e', 'i'],
  noper: ['SEVILLA','ANDALUCIA','ESPANA','MADRID','CONTRATACION','DIPUTACION','AYUNTAMIENTO','JUNTA','SERVICIO','PROVINCIAL','TESORERIA','SECRETARIA','INTERVENCION','PRESIDENCIA','ALCALDIA','ESTADO','GOBIERNO','MINISTERIO','CONSEJERIA','UNION','EUROPEA','LEY','REAL','DECRETO','ORDEN','ARTICULO','PLIEGO','CLAUSULA','LOTE','ANEXO','EXPEDIENTE','RESOLUCION'],
  stop: ['EL','LA','LOS','LAS','CON','POR','DE','DEL','EN','QUE','Y','A','AL','SE','SU','SUS','UN','UNA','ENTRE','PARA','ESTA','ESTE','DICHA','DICHO','EMPRESA','ENTIDAD','MERCANTIL','SOCIEDAD','LICITADOR','LICITADORA','ADJUDICATARIO','ADJUDICATARIA','CONTRATISTA','SEGUN','TRAS','ANTE','POSTERIORMENTE','DESPUES','SR','SRA','D','DNA','DON','DONA','FINALIZADO','RESOLUCION','CONTRATO','OFERTA','PROPOSICION','LA','NIF','CIF','CON','SOBRE','FRENTE','TAMBIEN','ASI','COMO','SI','NO','O','E','U'],
  lugar: ['UNIVERSIDAD','COLEGIO','IES','CEIP','INSTITUTO','ESCUELA','ACADEMIA','HOSPITAL','CENTRO','BIBLIOTECA','MUSEO','TEATRO','PARQUE','PLAZA','CALLE','AVENIDA','AVDA','PASEO','CAMINO','CARRETERA','BARRIADA','RONDA','GLORIETA','POLIGONO','URBANIZACION','ESTACION','AEROPUERTO','PUERTO','PUENTE','FUNDACION','ASOCIACION','PREMIO','MERCADO','PABELLON','ESTADIO','RESIDENCIA','HOTEL','IGLESIA','PARROQUIA','HERMANDAD','SAN','SANTA','SANTO','VIRGEN','CIUDAD','VILLA'],
  /* verbos y rótulos que cierran un nombre */
  corte: ['PRESENTA', 'PRESENTAN', 'COMPARECE', 'COMPARECEN', 'DECLARA', 'DECLARAN', 'SOLICITA', 'SOLICITAN', 'MANIFIESTA', 'EXPONE', 'INTERPONE', 'ALEGA', 'FORMULA', 'ACTUA', 'APORTA', 'ACREDITA', 'FIRMA', 'FIRMAN', 'DNI', 'D.N.I', 'NIF', 'N.I.F', 'NIE', 'CON', 'EN'],
  /* apellidos que también son palabras corrientes: en minúscula y tras determinante no se propagan */
  comunes: ['CAMPO', 'ROSA', 'FLORES', 'CRUZ', 'BLANCO', 'RUBIO', 'MORENO', 'DELGADO', 'CALVO', 'BUENO', 'LEAL', 'LEON', 'PRADO', 'VEGA', 'FUENTE', 'FUENTES', 'PUERTA', 'RIOS', 'TORRES', 'CASAS', 'RAMOS', 'REYES', 'CABALLERO', 'GUERRERO', 'VALLE', 'MONTES', 'PENA', 'SIERRA', 'SOTO', 'IGLESIAS', 'CASTILLO', 'PARDO', 'BRAVO', 'CANO', 'FRANCO', 'GALLEGO', 'SERRANO', 'MESA'],
  determinantes: ['el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas', 'del', 'al', 'este', 'esta', 'ese', 'esa', 'su', 'sus'],
  /* cargos y rótulos: una línea que empieza así no continúa el nombre de la anterior */
  rol: ['PRESIDENTE', 'PRESIDENTA', 'SECRETARIO', 'SECRETARIA', 'ALCALDE', 'ALCALDESA', 'INTERVENTOR', 'INTERVENTORA', 'TESORERO', 'TESORERA', 'DIRECTOR', 'DIRECTORA', 'JEFE', 'JEFA', 'FDO', 'FIRMADO', 'TECNICO', 'TECNICA', 'VOCAL', 'INTERESADO', 'INTERESADA', 'ATENTAMENTE', 'DOMICILIO', 'NOMBRE', 'FECHA', 'ASUNTO'],
  /* tras estas palabras («Ayuntamiento de…») lo que sigue sin tratamiento es un lugar */
  entidades: ['Ayuntamiento', 'AYUNTAMIENTO', '[Mm]unicipio', 'MUNICIPIO', '[Cc]iudad', 'CIUDAD', '[Pp]rovincia', 'PROVINCIA'],
  /* terminaciones SA, SL, SC o CB sin puntos ni separación */
  apellidosForma: ['SOSA', 'ROSA', 'SOUSA', 'BARBOSA', 'ESPINOSA', 'REINOSA', 'MENDOSA', 'HINOJOSA', 'PEDROSA', 'CARRASCOSA', 'FIGUEROSA', 'CARDOSA', 'RAPOSA', 'DEHESA'],
  palabrasForma: ['EMPRESA', 'MESA', 'CASA', 'COSA', 'CAUSA', 'PAUSA', 'PROSA', 'MASA', 'PASA', 'DEFENSA', 'PRENSA', 'EXPRESA', 'PRECISA', 'DIVERSA', 'FALSA', 'BOLSA', 'REMESA', 'PROMESA', 'SORPRESA', 'IMPRESA', 'PRESA', 'REVISA', 'AVISA', 'VISA', 'GRASA', 'USA'],
  /* direcciones */
  vias: ['C\\/|C\\.|Calle|Avda\\.?|Av\\.|Avenida|Plaza|Pza\\.?|Paseo|P\\.º|Camino|Ctra\\.?|Carretera|Urbanizaci[oó]n|Urb\\.|Pol[ií]gono|Barriada|Ronda|Traves[ií]a|Glorieta|Callej[oó]n|Pasaje|Bulevar|V[ií]a'],
  /* vías escritas de cualquier forma: solo cuentan con un rótulo de domicilio delante o con número, piso o código postal */
  viasMin: ['c\\/|calle|avda\\.?|avenida|av\\.|plaza|pza\\.?|paseo|camino|ctra\\.?|carretera|urbanizaci[oó]n|urb\\.|pol[ií]gono|barriada|ronda|traves[ií]a|glorieta|callej[oó]n|pasaje|bulevar'],
  ctxDir: ['domicilio(?:\\s+(?:en|fiscal|social))?|domiciliad[oa]\\s+en|direcci[oó]n(?:\\s+postal)?|reside\\s+en|vive\\s+en|sit[oa]\\s+en'],
  /* nombres de persona que también son palabras corrientes: no se propagan solos */
  comunNombre: 'ABRIL MAYO JUNIO JULIO AGOSTO ROSA PILAR VICTORIA MERCEDES CONSUELO ROCIO ESPERANZA SOL LUZ CRUZ PAZ MAR DOLORES NIEVES REMEDIOS SOLEDAD ANGUSTIAS ENCARNACION CONCEPCION ASUNCION PRESENTACION INMACULADA ROSARIO CARIDAD PIEDAD AMPARO SOCORRO MILAGROS REYES SANTOS LEON FRANCO BLANCO CAMPO MONTE PRADO RIO SIERRA VEGA IGLESIAS CAMINO PUERTA FUENTE TORRE CASTILLO PINO OLIVO FLORES REY CONDE DUQUE CABALLERO BRAVO DELGADO MORENO RUBIO NUEVO SEGUNDO PRIMERO JUSTO CLEMENTE MODESTO LINO PATRICIO MARCIAL DON GIL SAN LUNA ESTRELLA AURORA ALBA VIRTUDES NATIVIDAD DOMINGO',
  /* rótulos de campos de nombre y apellidos */
  campos: {completo: 'nombre\\s+y\\s+apellidos|apellidos\\s+y\\s+nombre', apellido: '(?:(?:primer|segundo|1\\.?\\s?er|2\\.?\\s?[º°o]|1\\.?\\s?[º°o])\\s+)?apellidos?(?:\\s+[12])?', nombre: 'nombre(?:\\s+de\\s+pila)?'},
  /* unidades que convierten una cifra en una cantidad y no en un número de portal */
  unidades: ['euros?|eur|d[ií]as?|meses|mes|a[ñn]os?|horas?|minutos?|metros?|m2|m²|km|kil[oó]metros?|kilos?|kg|toneladas|actuaciones|ofertas|unidades|plazas|lotes|pesetas|millones|mil|puntos|por\\s+ciento|alumnos|personas|trabajadores|viviendas|parcelas|pasos|soluciones|de\\s+(?:enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|setiembre|octubre|noviembre|diciembre)'],
  /* palabras que no forman parte del nombre de una vía */
  noDir: 'IMPORTE IMPORTES EUROS EURO PRESUPUESTO COSTE COSTO PRECIO CUANTIA CANTIDAD TASA SANCION ASCIENDE ASCIENDEN ASCENDERA COSTARA COSTARAN CUESTA CUESTAN SE ES SON SERA SERAN FUE HA HAN POR PARA CON SIN ENTRE EJECUTARA EJECUTARAN ABONARA ABONARAN PERCIBIRA PERCIBE ABONA ABONAN PAGA PAGARA MIDE TIENE TENDRA REQUIERE QUEDARA PERMANECERA CERRADA CORTADA OBRAS OBRA LOTE PLAZO OBJETO CONTRATO ADJUDICA APRUEBA DOTARA NUMEROS ANUALES MENSUALES SEGUN DURANTE DESDE HASTA QUE COMO CUANDO DONDE VALOR GASTO PAGO FIANZA IVA TOTAL FECHA PERIODO VACANTE',
  sufijosDir: ['piso|planta|esc(?:alera)?\\.?|portal|puerta|pta\\.?|bloque|bajo|bj|local|izda\\.?|izqda\\.?|izq(?:uierda)?\\.?|dcha\\.?|derecha'],
  /* expedientes y registros */
  refs: ['[Ee]xpediente|[Ee]xpte\\.?|[Ee]xp\\.|[Rr]eferencia|[Rr]ef\\.|[Rr]egistro(?:\\s+de)?(?:\\s+(?:[Ee]ntrada|[Ss]alida))?|R\\.?\\s?[ES]\\.|[Nn][º°o]\\.?\\s*(?:de\\s+)?(?:registro|entrada|salida|expediente|asiento|oficio|protocolo)|[Aa]siento|[Oo]ficio|[Ee]ntrada|[Ss]alida|[Pp]rotocolo|[Nn][úu]mero\\s+de\\s+(?:expediente|registro|entrada|salida|asiento|oficio|protocolo|resoluci[oó]n|decreto)|(?<!Real\\s)(?<!Legislativo\\s)(?:Decreto|Resoluci[oó]n)\\s+(?:n[º°o]\\.?|n[úu]m\\.?|n[úu]mero)'],
  /* formas jurídicas */
  formas: ['Ltd\\.?|Limited|LLC|LLP|PLC|Inc\\.|GmbH|SARL|SAS|SRL|S\\.?\\s?L\\.?\\s?U\\.?|S\\.?\\s?A\\.?\\s?U\\.?|S\\.?\\s?L\\.?\\s?L\\.?|S\\.?\\s?L\\.?\\s?P\\.?|S\\.?\\s?L\\.?|S\\.?\\s?A\\.?|S\\.?\\s?Coop(?:\\.|erativa)?(?:\\s?And\\.?)?|U\\.?\\s?T\\.?\\s?E\\.?|S\\.?\\s?C\\.?|C\\.?\\s?B\\.?|S\\.?\\s?Com\\.?|Sociedad\\s+(?:Limitada|An[oó]nima|Cooperativa|Civil)(?:\\s+(?:Unipersonal|Profesional))?'],
  /* bloques de firma o verificación (sin distinguir mayúsculas) */
  firma: [/c[oó]digo\s+(seguro\s+de\s+)?verificaci[oó]n|\bCSV\b\s*[:\-–]|\bBIDI\b|verificable\s+en|verificar\s+(la\s+)?(autenticidad|integridad)|firmado\s+(electr[oó]nica|digital)mente|firmado\s+por\b|firma\s+electr[oó]nica|documento\s+firmado|sellado\s+electr[oó]nicamente|sello\s+de\s+tiempo|huella\s+digital|fecha\s+y\s+hora\s+de\s+firma|puede\s+verificar|csv\s+de\s+verificaci/.source],
  /* expresiones que anuncian un número de afiliación o colegiación */
  nss: [/[Ss]eguridad\s+[Ss]ocial|afiliaci[oó]n|\bNSS\b|N[º°o]\.?\s*(?:de\s+)?SS|[Cc]olegiad[oa]/.source]
};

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

/* ANONIMIZA · © 2026 Manuel Barrera Anglada · SPDX-License-Identifier: EUPL-1.2 */
/* ---------- Perfil lingüístico autónomo: català. Se combina siempre DESPUÉS del castellano ----------
   Pendiente de revisión por persona competente. Las reglas propias de esta lengua se añaden aquí. */
var AN_PERFILES = AN_PERFILES || {};
AN_PERFILES.ca = anSuma(AN_RECURSOS.catval, {
});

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

/* ANONIMIZA · © 2026 Manuel Barrera Anglada · SPDX-License-Identifier: EUPL-1.2 */
/* ---------- Perfil lingüístico: inglés (convenciones del Reino Unido y de Estados Unidos). Solo datos; la lógica está en motor.js ----------
   Redactado por Claude y contrastado por GPT, a partir de conocimiento general de uso: sin copiar listas de terceros.
   Sin revisión de una persona competente en inglés. Los identificadores territoriales (GB, US) están en territorio_ext.js. */
var AN_PERFILES = AN_PERFILES || {};
AN_PERFILES.en = {
  cues: ['Mr\\.?|Mrs\\.?|Ms\\.?|Miss(?=\\s)|Mx\\.?|Mister|Madam(?=\\s+[\\p{Lu}])|Dr\\.?|Prof\\.?|Professor|Sir(?=\\s+[\\p{Lu}])|Dame|Lady|Lord|Rev\\.?|Reverend|Hon\\.?|Judge|Justice|Dear|(?:Yours\\s+(?:sincerely|faithfully)|Sincerely|(?:Kind|Best)\\s+regards|Regards|Best\\s+wishes)\\s*,|Signed\\s*(?:by)?\\s*:?|Signature\\s*:|(?:Employee|Applicant|Claimant|Tenant|Customer|Client|Patient|Beneficiary|Witness|Account\\s+holder|Contact)\\s+name\\s*:|Full\\s+name\\s*:|(?:First|Last|Given|Family|Middle)\\s+names?\\s*:|Surname\\s*:|Forenames?\\s*:|Name\\s*:|Attn\\.?\\s*:?|Attention\\s*:|c\\/o|[Cc]are\\s+of|(?:[Rr]epresented\\s+by|[Oo]n\\s+behalf\\s+of|[Ii]nstructed\\s+by)(?:\\s+(?:Mr\\.?|Mrs\\.?|Ms\\.?|Miss|Dr\\.?|Prof\\.?|Sir|Dame|Lord|Lady))?|(?:his|her|their)\\s+(?:son|daughter|child|husband|wife|brother|sister|father|mother|partner|nephew|niece|grandson|granddaughter)\\s+|v\\.|vs\\.?|versus|(?:[Nn][ée]e|[Ff]ormerly(?:\\s+known\\s+as)?|[Aa]lias|a\\.k\\.a\\.|[Aa]lso\\s+known\\s+as)\\s+', 'Mr\\.?|Mrs\\.?|Ms\\.?'],
  debiles: [],
  enumera: ['section|paragraph|clause|article|item|point|appendix|annex|schedule|part|option|criterion|criteria'],
  cuesMin: ['[Mm]r\\.?(?=\\s)|[Mm]rs\\.?(?=\\s)|[Mm]s\\.?(?=\\s)|[Mm]iss(?=\\s)|[Dd]r\\.?(?=\\s)|[Pp]rof\\.?(?=\\s)|[Ff]ull\\s+name\\s*:|[Nn]ame\\s*:|[Ss]urname\\s*:|[Ff]irst\\s+name\\s*:|[Ll]ast\\s+name\\s*:|[Ff]orenames?\\s*:'],
  finMin: 'WAS IS HAS HAVE HAD AND OR OF IN ON AT TO FROM WITH FOR BY THE A AN ATTENDED SIGNED STATED CONFIRMED LIVES RESIDES RESIDING LIVING REQUESTED SUBMITTED FILED APPLIED PAID WROTE SAID ADDRESS TEL TELEPHONE EMAIL PHONE DOB AGED BORN',
  roles: ['[Aa]pplicant|APPLICANT|[Cc]laimant|[Dd]efendant|[Rr]espondent|[Aa]ppellant|[Pp]laintiff|[Pp]etitioner|[Tt]enant|[Ll]andlord|[Ll]essee|[Ll]essor|[Ll]icensee|[Ll]icensor|[Ee]mployee|[Cc]ustomer|[Cc]lient|[Pp]atient|[Ww]itness|[Ss]ignatory|[Rr]ecipient|[Bb]eneficiary|[Aa]ccount\\s+holder|[Cc]ontact(?:\\s+person)?|[Rr]epresentative|[Gg]uarantor|[Bb]orrower|[Dd]ata\\s+subject|[Nn]ext\\s+of\\s+kin'],
  copulas: ['is', 'was'],
  terminaciones: ['tion|sion|ment|ness|ity|ance|ence|able|ible|ious|ive'],
  nopersona: 'DEPARTMENT COMMITTEE COUNCIL MINISTRY OFFICE AUTHORITY COMMISSION COURT TRIBUNAL AGENCY BOARD SERVICE SERVICES UNIVERSITY COLLEGE SCHOOL HOSPITAL TRUST GOVERNMENT PARLIAMENT ASSEMBLY BUREAU DIRECTORATE DIVISION UNIT TEAM GROUP COMPANY CORPORATION LIMITED FOUNDATION INSTITUTE ASSOCIATION SOCIETY FEDERATION UNION BANK CHAMBER AGREEMENT CONTRACT TENDER PROJECT PROGRAMME PROGRAM REPORT REGULATIONS REGULATION ACT BILL LAW POLICY STATEMENT NOTICE ORDER DECISION JUDGMENT JUDGEMENT SCHEDULE APPENDIX ANNEX SECTION ARTICLE CLAUSE PARAGRAPH CHAPTER TABLE FIGURE TERMS CONDITIONS',
  nombres: 'james john robert michael william david richard joseph thomas charles christopher daniel matthew anthony andrew paul steven kenneth joshua kevin brian george edward ronald timothy jason jeffrey ryan jacob gary nicholas eric jonathan stephen larry justin scott brandon benjamin samuel gregory alexander patrick jack dennis jerry tyler aaron henry douglas peter adam nathan zachary walter harold kyle carl arthur gerald roger keith jeremy terry lawrence sean christian albert joe ethan austin jesse willie billy bryan bruce jordan ralph roy noah dylan eugene wayne alan juan louis russell gabriel randy philip harry vincent bobby johnny logan oliver harry jacob charlie thomas george oscar leo archie alfie freddie theo arthur harrison reggie stanley ronnie jamie callum liam connor declan finn rory fraser angus hamish duncan ewan malcolm graham colin neil iain alistair simon martin howard clive trevor derek barry norman raymond leonard marcus luke mohammed muhammad ahmed ali omar hassan hussein ibrahim yusuf imran tariq raj rahul amit anil vikram sanjay arjun krishna wei jun hiroshi kenji carlos miguel jose luis jorge pedro pablo diego mary patricia jennifer linda elizabeth barbara susan jessica sarah karen lisa nancy betty margaret sandra ashley kimberly emily donna michelle carol amanda melissa deborah stephanie rebecca sharon laura cynthia kathleen amy angela shirley anna brenda pamela nicole samantha katherine christine helen debra rachel carolyn janet maria heather diane catherine julie victoria joyce lauren kelly christina joan evelyn judith megan andrea cheryl hannah jacqueline martha gloria teresa sara janice julia marie madison olivia sophia isabella charlotte amelia emma ava mia harper abigail ella chloe lily lucy ruby evie freya isla poppy daisy florence eleanor alice holly molly jessica natalie zoe leah erin niamh siobhan aoife ciara orla fiona morag heather eilidh catriona gemma kirsty louise joanne claire denise gillian wendy tracey tracy sheila maureen doreen beryl hilary patsy priya anita sunita kavita meera deepa asha fatima aisha zainab amina layla yasmin mei ling xin yuki sakura sofia isabel carmen lucia kathryn katie kate jane mary-jane jenny jenna jill joanna hazel gladys edith ethel muriel marjorie enid vera ivy dorothy ruth frances leslie vivian cecilia agnes naomi esther miriam rosa rita tina tanya tara sheena shona',
  particulas: ['de', 'del', 'la', 'le', 'van', 'von', 'der', 'den', 'du', 'des', 'di', 'da', 'dos', 'das', 'el', 'al', 'bin', 'ibn', 'bint', 'ter', 'ten', 'st'],
  separadores: ['and', '&'],
  pospuestos: ['v\\.|vs\\.?|versus'],
  noper: ['LONDON', 'ENGLAND', 'SCOTLAND', 'WALES', 'BRITAIN', 'UK', 'USA', 'UNITED', 'KINGDOM', 'STATES', 'AMERICA', 'EUROPEAN', 'UNION', 'ACT', 'SECTION', 'ARTICLE', 'REGULATION', 'REGULATIONS', 'CLAUSE', 'SCHEDULE', 'APPENDIX', 'ANNEX', 'PART', 'CHAPTER', 'GOVERNMENT', 'PARLIAMENT', 'COUNCIL', 'COMMISSION', 'COMMITTEE', 'DEPARTMENT', 'MINISTRY', 'TREASURY', 'OFFICE', 'AGENCY', 'AUTHORITY', 'TRIBUNAL', 'COURT'],
  stop: ['A', 'AN', 'AND', 'OF', 'IN', 'ON', 'AT', 'TO', 'FROM', 'WITH', 'FOR', 'BY', 'OR', 'BUT', 'AS', 'IS', 'WAS', 'ARE', 'WERE', 'THIS', 'THAT', 'THESE', 'THOSE', 'IT', 'ITS', 'HIS', 'HER', 'THEIR', 'OUR', 'YOUR', 'MY', 'ALL', 'ANY', 'SOME', 'EACH', 'EVERY', 'NO', 'NOT', 'IF', 'WHEN', 'WHERE', 'WHILE', 'AFTER', 'BEFORE', 'DURING', 'UNDER', 'OVER', 'BETWEEN', 'ALSO', 'PLEASE', 'DEAR', 'THANK', 'THANKS', 'HELLO', 'HI', 'SIR', 'SIRS', 'MADAM', 'MR', 'MRS', 'MS', 'MISS', 'MX', 'DR', 'PROF', 'PROFESSOR', 'CHAIR', 'CHAIRMAN', 'CHAIRWOMAN', 'SPEAKER', 'REGARDS', 'SINCERELY', 'YOURS', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY', 'JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER', 'TODAY', 'YESTERDAY', 'TOMORROW', 'LATER', 'THEN', 'HOWEVER', 'MEANWHILE', 'SUBSEQUENTLY', 'ACCORDING', 'SECTION', 'ARTICLE', 'CLAUSE', 'RE', 'REF', 'ATTN'],
  lugar: ['UNIVERSITY', 'COLLEGE', 'SCHOOL', 'ACADEMY', 'HOSPITAL', 'CLINIC', 'LIBRARY', 'MUSEUM', 'THEATRE', 'THEATER', 'PARK', 'SQUARE', 'STREET', 'ROAD', 'AVENUE', 'LANE', 'DRIVE', 'CLOSE', 'COURT', 'CRESCENT', 'GARDENS', 'PLACE', 'TERRACE', 'WAY', 'BOULEVARD', 'STATION', 'AIRPORT', 'PORT', 'BRIDGE', 'CHURCH', 'CATHEDRAL', 'ABBEY', 'CASTLE', 'HOTEL', 'STADIUM', 'CENTRE', 'CENTER', 'CITY', 'COUNTY', 'VILLAGE', 'TOWN', 'SAINT', 'ST', 'MOUNT', 'LAKE', 'RIVER', 'FOUNDATION', 'ASSOCIATION', 'BUILDING', 'TOWER', 'HOUSE', 'HALL'],
  corte: ['SIGNED', 'ATTENDED', 'REPRESENTED', 'STATED', 'CONFIRMED', 'REQUESTED', 'SUBMITTED', 'FILED', 'APPLIED', 'OBJECTED', 'WROTE', 'SAID', 'LIVES', 'RESIDES', 'WAS', 'IS', 'HAS', 'HAD', 'WILL', 'PAID', 'AND', 'OR', 'OF', 'WITH', 'FOR', 'TEL', 'EMAIL', 'DOB', 'NINO', 'SSN', 'KC', 'QC', 'MP', 'MBE', 'OBE', 'CBE', 'PHD', 'ESQ', 'ESQ.', 'MD'],
  comunes: ['GREEN', 'BROWN', 'WHITE', 'BLACK', 'GREY', 'GRAY', 'HALL', 'MARSH', 'FIELD', 'FIELDS', 'HILL', 'WOOD', 'WOODS', 'BANKS', 'BAKER', 'COOK', 'COOPER', 'MILLER', 'TAYLOR', 'KING', 'PRINCE', 'BISHOP', 'KNIGHT', 'FOSTER', 'PARKER', 'FISHER', 'HUNTER', 'MASON', 'PAGE', 'RICE', 'STONE', 'WARD', 'YOUNG', 'LONG', 'SHORT', 'SMALL', 'STRONG', 'SWEET', 'WEST', 'EAST', 'NORTH', 'SOUTH', 'BELL', 'LAKE', 'BROOK', 'BROOKS', 'CROSS', 'CHURCH', 'MILLS'],
  determinantes: ['the', 'a', 'an', 'this', 'that', 'these', 'those', 'his', 'her', 'their', 'our', 'your', 'my', 'its'],
  rol: ['DIRECTOR', 'CHAIRMAN', 'CHAIR', 'CHAIRWOMAN', 'CEO', 'CFO', 'COO', 'SECRETARY', 'TREASURER', 'PRESIDENT', 'MANAGER', 'SIGNED', 'NAME', 'DATE', 'ADDRESS', 'SUBJECT', 'REGARDS', 'SINCERELY', 'YOURS', 'APPLICANT', 'CLAIMANT', 'DEFENDANT', 'RESPONDENT', 'WITNESS', 'TENANT', 'LANDLORD'],
  entidades: ['City', 'CITY', 'County', 'COUNTY', 'Borough', 'BOROUGH', 'Town', 'TOWN', 'Council', 'COUNCIL'],
  apellidosForma: [],
  palabrasForma: [],
  /* El inglés escribe el número antes de la vía; las vías se reconocen en dirNum. No se usan las formas «vía + número». */
  vias: [], viasMin: [],
  dirNum: [
    /* Reino Unido y Estados Unidos: [Flat 2, ]7 Rose Court[, Apt 3B][, Ciudad][, CP] */
    '(?:(?:Flat|Apt\\.?|Apartment|Unit|Suite|Ste\\.?|Room|Rm\\.?|Floor|Fl\\.?)\\s+#?[\\dA-Za-z]{1,4},?\\s+)?\\d{1,5}[A-Za-z]?(?:\\s?[-–]\\s?\\d{1,5}[A-Za-z]?)?,?\\s+(?:(?:N\\.?|S\\.?|E\\.?|W\\.?|North|South|East|West|NE|NW|SE|SW)\\s+)?(?:[\\p{L}\\p{M}\'’.\\-]+\\s+){1,4}?(?:Street|St\\.?|Road|Rd\\.?|Avenue|Ave\\.?|Lane|Ln\\.?|Drive|Dr\\.?|Close|Court|Ct\\.?|Crescent|Cres\\.?|Gardens|Gdns\\.?|Place|Pl\\.?|Square|Sq\\.?|Terrace|Ter\\.?|Way|Boulevard|Blvd\\.?|Grove|Park|Hill|Mews|Row|Walk|Parade|Highway|Hwy\\.?|Circle|Cir\\.?|Trail|Parkway|Pkwy\\.?|Broadway|Green|Rise|Gate|Heights|Quay|Wharf|Yard|Lodge|House|Villas|Cottages)(?![\\p{L}\\p{M}])\\.?(?:(?:,?\\s*(?:(?:Apt|Apartment|Flat|Unit|Suite|Ste|Floor|Fl)\\.?\\s*#?[\\dA-Za-z]{1,4}|(?:First|Second|Third|Fourth|Fifth|Top|Ground|\\d{1,2}(?:st|nd|rd|th))\\s+Floor|#\\s?[\\dA-Za-z]{1,4}))){0,2}(?:,?\\s+(?:[\\p{L}\\p{M}\'’.\\-]+\\s+){0,2}?[\\p{L}\\p{M}\'’.\\-]+,?\\s+(?:(?:[A-Za-z]{1,2}\\d[A-Za-z\\d]?\\s?\\d[A-Za-z]{2})|(?:[A-Z]{2}\\s+\\d{5}(?:-\\d{4})?))(?![\\dA-Za-z]))?',
    '(?<![\\p{L}\\d])P\\.?\\s?O\\.?\\s+Box\\s+\\d{1,7}(?:,?\\s+(?:[\\p{L}\\p{M}\'’.\\-]+\\s+){0,2}?[\\p{L}\\p{M}\'’.\\-]+)?(?:,?\\s+(?:(?:[A-Za-z]{1,2}\\d[A-Za-z\\d]?\\s?\\d[A-Za-z]{2})|(?:[A-Z]{2}\\s+\\d{5}(?:-\\d{4})?))(?![\\dA-Za-z]))?'
  ],
  ctxDir: ['address(?:\\s+(?:line\\s+\\d|of\\s+residence))?|residing\\s+at|resides\\s+at|lives\\s+at|living\\s+at|located\\s+at|registered\\s+office(?:\\s+at)?'],
  campos: {completo: 'full\\s+name|name\\s+and\\s+surname|surname\\s+and\\s+(?:first\\s+)?name', apellido: '(?:last|family)\\s+names?|surnames?', nombre: '(?:first|given)\\s+names?|forenames?'},
  unidades: ['pounds?|dollars?|USD|GBP|EUR|euros?|days?|weeks?|months?|years?|hours?|minutes?|units?|items?|per\\s+cent|percent|people|persons|metres?|meters?|miles?|km|kg|sq\\.?\\s?ft|of\\s+(?:January|February|March|April|May|June|July|August|September|October|November|December)'],
  noDir: 'AMOUNT TOTAL BUDGET COST PRICE FEE FEES SUM VALUE IS ARE WAS WERE WILL SHALL MUST FOR WITH WITHOUT BETWEEN DURING FROM UNTIL THAT WHICH WHEN WHERE PAID PAYMENT CONTRACT TENDER LOT TERM DEADLINE VAT TAX DATE PERIOD',
  sufijosDir: ['flat|apt\\.?|apartment|unit|suite|floor|room'],
  refs: ['(?:Payroll|Employee|Staff|Personnel)\\s+(?:reference|ref\\.?|number|no\\.?|ID)|(?:Case|Claim|File|Matter|Invoice|Account|Policy|Docket|Application|Registration|Order|Ticket|Customer|Reference|Our\\s+ref|Your\\s+ref)\\s+(?:reference|ref\\.?|number|no\\.?|#)|(?:Reference|Ref\\.?)(?![A-Za-z])|(?:[Cc]ase|[Cc]laim|[Ff]ile|[Mm]atter|[Ii]nvoice|[Pp]olicy|[Dd]ocket)\\s+(?:no\\.?|number|#)'],
  formas: ['Limited|Ltd\\.?|L\\.?L\\.?C\\.?|LLP|L\\.P\\.|plc|PLC|Plc|P\\.L\\.C\\.|Inc\\.?|Incorporated|Corp\\.?|Corporation|Co\\.'],
  conectores: ['of', 'and', '&', 'the', 'de', 'la', 'le', 'van', 'von', 'der'],
  empStrict: true,
  posesivo: ['[\'’]s'],
  firma: [/verification\s+code|verify\s+(?:at|this|online)|electronically\s+signed|digitally\s+signed|signed\s+electronically|e-?signature|certificate\s+of\s+completion|docusign\s+envelope\s+id/.source]
};

/* ANONIMIZA · © 2026 Manuel Barrera Anglada · SPDX-License-Identifier: EUPL-1.2 */
/* ---------- Perfil lingüístico: francés (convenciones de Francia). Solo datos; la lógica está en motor.js ----------
   Redactado por Claude y contrastado por GPT, a partir de conocimiento general de uso: sin copiar listas de terceros.
   Sin revisión de una persona competente en francés. Los identificadores territoriales (FR) están en territorio_ext.js. */
var AN_PERFILES = AN_PERFILES || {};
AN_PERFILES.fr = {
  cues: ['Monsieur|Madame|Mademoiselle|Mesdames|Messieurs|M\\.|MM\\.|Mme\\.?|Mmes\\.?|Mlle\\.?|Mlles\\.?|Dr\\.?|Docteur|Pr\\.?|Professeure?|Ma[îi]tre|Me(?=\\s+[\\p{Lu}])|Sieur|Cher|Ch[èe]re|(?:Cordialement|Bien\\s+cordialement|Sinc[èe]res\\s+salutations|Respectueusement)\\s*,|Sign[ée]e?\\s*:|Signature\\s*:|Nom\\s+et\\s+pr[ée]noms?\\s*:|Nom\\s+complet\\s*:|Pr[ée]noms?\\s*:|Nom\\s+de\\s+famille\\s*:|Nom\\s*:|Titulaire\\s*:|Attn\\.?\\s*:|[ÀA]\\s+l[\'’]attention\\s+de|repr[ée]sent[ée]e?\\s+par(?:\\s+(?:Monsieur|Madame|Mademoiselle|M\\.|Mme\\.?|Mlle\\.?|Ma[îi]tre|Me|Dr\\.?))?|(?:son|sa|leur|ses)\\s+(?:fils|fille|enfant|enfants|[ée]poux|[ée]pouse|mari|femme|fr[èe]re|s[œo]ur|p[èe]re|m[èe]re|compagnon|compagne|neveu|ni[èe]ce)\\s+|(?:[Nn][ée]e?|[Ee]x-?\\s?[ée]pouse|[Éé]pouse|[Vv]euve|dite?|alias|a\\.k\\.a\\.|pseudonyme)\\s+'],
  debiles: [],
  enumera: ['article|alin[ée]a|paragraphe|point|annexe|clause|section|chapitre|option|crit[èe]re|titre|livre'],
  cuesMin: ['[Mm]onsieur(?=\\s)|[Mm]adame(?=\\s)|[Mm]ademoiselle(?=\\s)|[Mm]\\.(?=\\s)|[Mm]me\\.?(?=\\s)|[Mm]lle\\.?(?=\\s)|[Dd]r\\.?(?=\\s)|[Nn]om(?:\\s+de\\s+famille)?\\s*:|[Pp]r[ée]noms?\\s*:|[Nn]om\\s+et\\s+pr[ée]noms?\\s*:|[Tt]itulaire\\s*:'],
  finMin: 'EST ETAIT A ONT AVAIT ET OU DE DU DES LE LA LES EN AU AUX POUR PAR SUR AVEC SANS COMPARU COMPARAIT SIGNE DECLARE CONFIRME DEMEURE HABITE RESIDE DOMICILIE DOMICILIEE NE NEE ADRESSE TEL TELEPHONE COURRIEL EMAIL AGE AGEE',
  roles: ['[Rr]equ[ée]rant(?:e)?|[Dd]emandeur(?:esse)?|[Dd][ée]fendeur(?:esse)?|[Aa]ppelant(?:e)?|[Ii]ntim[ée](?:e)?|[Pp]laignant(?:e)?|[Ll]ocataire|[Bb]ailleur(?:esse)?|[Pp]ropri[ée]taire|[Ss]alari[ée](?:e)?|[Cc]lient(?:e)?|[Pp]atient(?:e)?|[Tt][ée]moin|[Ss]ignataire|[Bb][ée]n[ée]ficiaire|[Tt]itulaire|[Cc]ontact|[Rr]epr[ée]sentant(?:e)?|[Gg]arant(?:e)?|[Ee]mprunteur|[Aa]dministr[ée](?:e)?|[Pp]ersonne\\s+concern[ée]e|[Pp]roche'],
  copulas: ['est', 'était'],
  terminaciones: ['tion|sion|ment|ité|ance|ence|able|ible|ique|ive|aire'],
  nopersona: 'MINISTERE MAIRIE PREFECTURE TRIBUNAL COUR CONSEIL COMMISSION ASSEMBLEE SENAT GOUVERNEMENT REPUBLIQUE ETAT DEPARTEMENT REGION COMMUNE SERVICE SERVICES DIRECTION AGENCE OFFICE INSTITUT UNIVERSITE ECOLE COLLEGE LYCEE HOPITAL CLINIQUE ASSOCIATION FONDATION SYNDICAT FEDERATION SOCIETE ENTREPRISE BANQUE CAISSE CONTRAT MARCHE APPEL OFFRE PROJET RAPPORT REGLEMENT LOI DECRET ARRETE CODE ARTICLE ANNEXE CLAUSE CHAPITRE TABLEAU CONDITIONS',
  nombres: 'jean pierre michel andre philippe rene louis alain jacques bernard marcel daniel roger robert paul claude christian henri georges nicolas francois patrick gerard christophe laurent thierry stephane eric olivier pascal sebastien julien david alexandre antoine thomas maxime lucas hugo theo nathan enzo louis gabriel arthur jules adam leo raphael ethan noah liam mathis mathieu quentin romain guillaume benoit vincent cedric fabrice frederic gilles guy yves serge denis didier dominique emmanuel franck herve jerome ludovic lionel loic marc mathias mickael nicolas pascal remi samuel simon valentin xavier yann youssef mohamed mohammed ahmed karim omar rachid said samir hamid jean-pierre jean-baptiste jean-claude jean-luc jean-marc jean-michel jean-paul jean-francois jean-louis jean-jacques jean-yves francois-xavier marie anne nathalie isabelle sylvie catherine francoise martine christine monique nicole sophie valerie veronique stephanie sandrine celine julie laurence aurelie camille claire emilie marion lea manon chloe emma ines jade louise alice lina rose anais clara juliette sarah laura lucie margaux pauline charlotte marine audrey caroline delphine elodie estelle florence helene isabel josiane laetitia lucile magali maryse mathilde melanie muriel odile patricia agnes brigitte chantal colette corinne danielle dominique eliane evelyne genevieve ghislaine gisele jacqueline jeanne josette liliane lucienne madeleine michele micheline nadine nelly noelle odette paulette renee simone solange suzanne sylviane therese yvette yvonne fatima aicha khadija leila nadia samira yasmine amina zahra marie-claire marie-france marie-christine marie-therese anne-marie anne-sophie marie-laure marie-pierre',
  particulas: ['de', 'du', 'des', 'la', 'le', 'les', 'van', 'von', 'der', 'den', 'di', 'da', 'del', 'el', 'al', 'ben', 'ould', 'bin', 'ibn'],
  separadores: ['et', '&'],
  noInicial: ['M\\.(?=\\s)'],
  noper: ['FRANCE', 'PARIS', 'REPUBLIQUE', 'FRANCAISE', 'ETAT', 'MINISTERE', 'MAIRIE', 'PREFECTURE', 'ARTICLE', 'LOI', 'DECRET', 'ARRETE', 'CODE', 'ANNEXE', 'CLAUSE', 'CHAPITRE', 'CONSEIL', 'COMMISSION', 'TRIBUNAL', 'COUR', 'GOUVERNEMENT', 'ASSEMBLEE', 'SENAT', 'EUROPEENNE', 'UNION'],
  stop: ['LE', 'LA', 'LES', 'UN', 'UNE', 'DES', 'DU', 'DE', 'ET', 'OU', 'EN', 'AU', 'AUX', 'POUR', 'PAR', 'SUR', 'SOUS', 'AVEC', 'SANS', 'CE', 'CET', 'CETTE', 'CES', 'SON', 'SA', 'SES', 'LEUR', 'LEURS', 'NOTRE', 'VOTRE', 'MON', 'MA', 'MES', 'TOUT', 'TOUS', 'TOUTE', 'SI', 'QUAND', 'APRES', 'AVANT', 'PENDANT', 'ENTRE', 'AUSSI', 'MAIS', 'DONC', 'PUIS', 'ENSUITE', 'TOUTEFOIS', 'CEPENDANT', 'MONSIEUR', 'MADAME', 'MADEMOISELLE', 'MESDAMES', 'MESSIEURS', 'M', 'MM', 'MME', 'MMES', 'MLLE', 'MLLES', 'DR', 'DOCTEUR', 'PR', 'PROFESSEUR', 'PROFESSEURE', 'MAITRE', 'ME', 'CHER', 'CHERE', 'SIEUR', 'LUNDI', 'MARDI', 'MERCREDI', 'JEUDI', 'VENDREDI', 'SAMEDI', 'DIMANCHE', 'JANVIER', 'FEVRIER', 'MARS', 'AVRIL', 'MAI', 'JUIN', 'JUILLET', 'AOUT', 'SEPTEMBRE', 'OCTOBRE', 'NOVEMBRE', 'DECEMBRE', 'AUJOURD', 'HIER', 'DEMAIN', 'CORDIALEMENT', 'ARTICLE', 'REF', 'OBJET'],
  lugar: ['UNIVERSITE', 'COLLEGE', 'ECOLE', 'LYCEE', 'HOPITAL', 'CLINIQUE', 'BIBLIOTHEQUE', 'MUSEE', 'THEATRE', 'PARC', 'PLACE', 'RUE', 'AVENUE', 'BOULEVARD', 'IMPASSE', 'CHEMIN', 'ALLEE', 'ROUTE', 'QUAI', 'COURS', 'PASSAGE', 'SQUARE', 'GARE', 'AEROPORT', 'PORT', 'PONT', 'EGLISE', 'CATHEDRALE', 'ABBAYE', 'CHATEAU', 'HOTEL', 'STADE', 'CENTRE', 'VILLE', 'COMMUNE', 'VILLAGE', 'SAINT', 'SAINTE', 'MONT', 'LAC', 'FLEUVE', 'FONDATION', 'ASSOCIATION', 'RESIDENCE', 'QUARTIER', 'FAUBOURG', 'HAMEAU', 'LIEU'],
  corte: ['SIGNE', 'SIGNEE', 'COMPARU', 'COMPARUE', 'DECLARE', 'CONFIRME', 'DEMEURE', 'HABITE', 'RESIDE', 'EST', 'ETAIT', 'A', 'AVAIT', 'ONT', 'SERA', 'ET', 'OU', 'AVEC', 'POUR', 'TEL', 'EMAIL', 'COURRIEL', 'NE', 'NEE', 'DOMICILIE', 'DOMICILIEE', 'REPRESENTE', 'REPRESENTEE', 'REPRESENTE', 'DEPOSE', 'DEPOSEE', 'RECU', 'RECUE'],
  comunes: ['BLANC', 'ROUX', 'PETIT', 'GRAND', 'LEBLANC', 'LEROY', 'ROY', 'PRINCE', 'DUC', 'COMTE', 'BARON', 'BOIS', 'DUBOIS', 'FONTAINE', 'MOULIN', 'PONT', 'CHAMP', 'MONTAGNE', 'RIVIERE', 'VALLEE', 'PRE', 'CLERC', 'MARCHAND', 'BOULANGER', 'FABRE', 'MEUNIER', 'TISSIER', 'ROSE', 'GAUTHIER', 'LAMBERT', 'ROBIN', 'CLEMENT', 'FRANCOIS', 'MARTIN'],
  determinantes: ['le', 'la', 'les', 'un', 'une', 'des', 'du', 'ce', 'cet', 'cette', 'ces', 'son', 'sa', 'ses', 'leur', 'leurs', 'notre', 'votre', 'mon', 'ma', 'mes'],
  rol: ['DIRECTEUR', 'DIRECTRICE', 'PRESIDENT', 'PRESIDENTE', 'SECRETAIRE', 'TRESORIER', 'TRESORIERE', 'MAIRE', 'ADJOINT', 'ADJOINTE', 'GERANT', 'GERANTE', 'SIGNE', 'NOM', 'PRENOM', 'DATE', 'ADRESSE', 'OBJET', 'CORDIALEMENT', 'REQUERANT', 'REQUERANTE', 'DEMANDEUR', 'DEMANDERESSE', 'DEFENDEUR', 'TEMOIN', 'LOCATAIRE', 'BAILLEUR'],
  entidades: ['Ville', 'VILLE', 'Commune', 'COMMUNE', 'Mairie', 'MAIRIE', 'D[ée]partement', 'DÉPARTEMENT', 'R[ée]gion', 'RÉGION'],
  apellidosForma: [],
  palabrasForma: [],
  vias: [], viasMin: [],
  dirNum: [
    /* Francia: [n.º][bis/ter] tipo de vía [nombre][ Norte/Sur/Este/Oeste][, CP Ciudad] */
    '\\d{1,4}(?:\\s?(?:bis|ter|quater|[A-Ca-c])(?![\\p{L}\\p{M}\\d]))?,?\\s+(?:rue|avenue|av\\.|boulevard|bd\\.?|bvd\\.?|place|pl\\.|impasse|chemin|ch\\.|all[ée]e|route|rte\\.?|quai|cours|passage|square|cit[ée]|villa|esplanade|sentier|ruelle|rond-point|faubourg|r[ée]sidence|lotissement|hameau|lieu-dit|promenade|parvis|mail|port|traverse|clos|domaine|zone|za|zac|parc)(?![\\p{L}\\p{M}])\\s*(?:(?:de\\s+la|de\\s+l[\'’]|du|des|de|d[\'’]|la|le|les|l[\'’])\\s*)?[\\p{L}\\p{M}\'’\\-]+(?:\\s+(?:de\\s+la|de\\s+l[\'’]|du|des|de|d[\'’]|la|le|les|l[\'’]|et|[\\p{Lu}][\\p{L}\\p{M}\'’\\-]*|[\\p{L}\\p{M}\'’\\-]*\\d[\\p{L}\\p{M}\'’\\-]*)){0,5}(?:,?\\s*(?:b[âa]timent|b[âa]t\\.?|escalier|esc\\.?|appartement|appt?\\.?|apt\\.?|logement|lgt\\.?|[ée]tage|r[ée]sidence|porte|bo[îi]te|bp)\\s*[\\dA-Za-z]{1,4}|,?\\s*\\d{1,2}\\s?(?:er|e|[èe]me|è)\\s+[ée]tage)*(?:,?\\s*(?:(?:\\d{5}(?:\\s+(?:[\\p{Lu}][\\p{L}\\p{M}\'’]*(?:[ \\-](?:sur|sous|en|les|le|la|lès|aux|saint|sainte)?[ \\-]?[\\p{Lu}][\\p{L}\\p{M}\'’]*){0,3}|[\\p{Ll}][\\p{L}\\p{M}\'’]*(?:-[\\p{L}\\p{M}\'’]+){0,3})(?:\\s+cedex(?:\\s+\\d{1,2})?)?)?)|(?:[\\p{Lu}][\\p{L}\\p{M}\'’\\-]*(?:\\s+[\\p{Lu}][\\p{L}\\p{M}\'’\\-]*){0,2}\\s*\\([\\p{L}\\p{M}\\s\\-]+\\)\\s+[A-Za-z]\\d[A-Za-z]\\s?\\d[A-Za-z]\\d)|(?:[\\p{Lu}][\\p{L}\\p{M}\'’\\-]*(?:\\s+[\\p{Lu}][\\p{L}\\p{M}\'’\\-]*){0,2},\\s*(?:QC|ON|NB|NS|PE|MB|SK|AB|BC|NL)\\s+[A-Za-z]\\d[A-Za-z]\\s?\\d[A-Za-z]\\d)))?',
    '(?<![\\p{L}\\d])(?:B\\.?P\\.?|C\\.?S\\.?)\\s*\\d{1,5},?\\s+\\d{5}\\s+(?![Cc]edex)[\\p{Lu}][\\p{L}\\p{M}\'’\\-]*(?:\\s+(?![Cc]edex)[\\p{Lu}][\\p{L}\\p{M}\'’\\-]*){0,2}(?:\\s+[Cc]edex(?:\\s+\\d{1,2})?)?'
  ],
  ctxDir: ['adresse|domicile|domicili[ée]e?(?:\\s+(?:au|à|a))?|demeur(?:e|ant)(?:\\s+(?:au|à|a))?|r[ée]sid(?:e|ant)(?:\\s+(?:au|à|a))?|habite(?:\\s+(?:au|à|a))?|si[èe]ge\\s+social'],
  campos: {completo: 'nom\\s+et\\s+pr[ée]noms?|nom\\s+complet|pr[ée]noms?\\s+et\\s+nom', apellido: 'nom(?:\\s+de\\s+famille)?', nombre: 'pr[ée]noms?'},
  unidades: ['euros?|eur|€|jours?|semaines?|mois|ans?|années?|heures?|minutes?|unit[ée]s?|articles?|pour\\s+cent|%|personnes|m[èe]tres?|km|kg|m2|m²|de\\s+(?:janvier|f[ée]vrier|mars|avril|mai|juin|juillet|ao[uû]t|septembre|octobre|novembre|d[ée]cembre)'],
  noDir: 'MONTANT TOTAL BUDGET COUT PRIX FRAIS SOMME VALEUR EST SONT ETAIT SERA DOIT POUR AVEC SANS ENTRE PENDANT DEPUIS JUSQU QUE QUI QUAND OU PAYE PAIEMENT CONTRAT LOT DUREE DELAI TVA IMPOT DATE PERIODE',
  sufijosDir: ['b[âa]timent|esc(?:alier)?\\.?|appartement|appt?\\.?|[ée]tage|porte'],
  refs: ['(?:[Dd]ossier|[Rr][ée]f[ée]rence|[Aa]ffaire|[Pp]roc[ée]dure|[Ff]acture|[Cc]ontrat|[Cc]ommande|[Rr]ecours|[Dd]emande)(?:\\s+(?:n[°º]|no\\.?|num[ée]ro|r[ée]f\\.?))?|[Rr][ée]f\\.?(?![A-Za-z])|[Nn][°º]\\s*(?:de\\s+)?(?:dossier|r[ée]f[ée]rence|affaire|proc[ée]dure|facture|contrat|commande)|[Nn]um[ée]ro\\s+(?:de\\s+)?(?:dossier|r[ée]f[ée]rence|affaire|proc[ée]dure|facture|contrat|commande)|R\\.?G\\.?\\s*(?:n[°º]|no\\.?)?'],
  formas: ['SARL|S\\.A\\.R\\.L\\.|SAS|S\\.A\\.S\\.|SASU|S\\.A\\.S\\.U\\.|SA|S\\.A\\.|SNC|SCI|SCP|SCM|SELARL|EURL|SCOP|GIE|SEM|SPA|Cie|GmbH'],
  conectores: ['de', 'du', 'des', 'la', 'le', 'les', 'et', '&', 'sur', 'en', 'aux', 'au'],
  empStrict: true,
  firma: [/code\s+de\s+v[ée]rification|v[ée]rifiable\s+(?:sur|en\s+ligne)|sign[ée]\s+[ée]lectroniquement|signature\s+[ée]lectronique|horodatage|cachet\s+[ée]lectronique|certificat\s+de\s+signature/.source]
};

/* ANONIMIZA · © 2026 Manuel Barrera Anglada · SPDX-License-Identifier: EUPL-1.2 */
/* ---------- Identificadores territoriales (España): no dependen del idioma elegido ---------- */
var AN_LETRAS = 'TRWAGMYFPDXBNJZSQVHLCKE';
function anDniOk(num, l){ return AN_LETRAS[parseInt(num, 10) % 23] === l.toUpperCase(); }
function anNieOk(p, num, l){ return anDniOk(({X: '0', Y: '1', Z: '2'})[p.toUpperCase()] + num, l); }
function anCifOk(p, num, c){
  p = p.toUpperCase(); c = c.toUpperCase();
  var d = num.split('').map(Number), sum = 0, i;
  for (i = 0; i < 7; i++){
    if (i % 2 === 0){ var x = d[i] * 2; sum += Math.floor(x / 10) + x % 10; } else sum += d[i];
  }
  var ctl = (10 - sum % 10) % 10, letter = 'JABCDEFGHI'[ctl];
  if ('PQRSWN'.indexOf(p) >= 0) return c === letter;
  if ('ABEH'.indexOf(p) >= 0) return c === String(ctl);
  return c === String(ctl) || c === letter;
}
function anIbanOk(s){
  s = s.replace(/[\s-]/g, '').toUpperCase();
  if (s.length < 15 || s.length > 34 || !/^[A-Z]{2}\d{2}[A-Z0-9]+$/.test(s)) return false;
  var t = s.slice(4) + s.slice(0, 4), rem = 0, i, ch;
  for (i = 0; i < t.length; i++){
    ch = t.charCodeAt(i);
    var v = ch >= 65 ? String(ch - 55) : t[i];
    for (var j = 0; j < v.length; j++) rem = (rem * 10 + Number(v[j])) % 97;
  }
  return rem === 1;
}

/* Cuenta española (CCC), NIF/NIE/CIF, catastro, teléfonos y matrículas */
function anTerritorio(cat, text, add){
  var m, re;
  if (cat === 'ccc'){
    re = /(?<!\d)\d{4}[\s-]?\d{4}[\s-]?\d{2}[\s-]?\d{10}(?!\d)/g;
    while ((m = re.exec(text))) add(m.index, m.index + m[0].length, 'iban');
  }
  if (cat === 'nif'){
    var cue = /(?:NIF|CIF|DNI|NIE|N\.I\.F\.|C\.I\.F\.|D\.N\.I\.)[\s:.\-ºnº]*$/i;
    re = /(?<![A-Za-z0-9])(\d{2}\.?\d{3}\.?\d{3})[\s-]?([A-Za-z])(?![A-Za-z0-9])/g;
    while ((m = re.exec(text))){
      var num = m[1].replace(/\./g, '');
      if (anDniOk(num, m[2]) || cue.test(text.slice(Math.max(0, m.index - 14), m.index))) add(m.index, m.index + m[0].length, 'nif', num + m[2].toUpperCase());
    }
    re = /(?<![A-Za-z0-9])([XYZxyz])[\s-]?(\d{7})[\s-]?([A-Za-z])(?![A-Za-z0-9])/g;
    while ((m = re.exec(text))){
      if (anNieOk(m[1], m[2], m[3]) || cue.test(text.slice(Math.max(0, m.index - 14), m.index))) add(m.index, m.index + m[0].length, 'nif', (m[1] + m[2] + m[3]).toUpperCase());
    }
    re = /(?<![A-Za-z0-9])([ABCDEFGHJNPQRSUVWabcdefghjnpqrsuvw])[\s-]?(\d{7})[\s-]?([0-9A-Ja-j])(?![A-Za-z0-9])/g;
    while ((m = re.exec(text))){
      if (anCifOk(m[1], m[2], m[3]) || cue.test(text.slice(Math.max(0, m.index - 14), m.index))) add(m.index, m.index + m[0].length, 'nif', (m[1] + m[2] + m[3]).toUpperCase());
    }
  }
  if (cat === 'refcod'){
    re = /(?<![A-Za-z0-9])(?:\d{4}\/[A-Z]{2,8}\/\d{2,}|[A-Z]{2,8}[-\/]\d{4}[-\/]\d{3,})(?![A-Za-z0-9])/g;
    while ((m = re.exec(text))) add(m.index, m.index + m[0].length, 'ref');
  }
  if (cat === 'catastro'){
    re = /(?<![A-Za-z0-9])\d{7}[A-Z]{2}\d{4}[A-Z]\d{4}[A-Z]{2}(?![A-Za-z0-9])/g;
    while ((m = re.exec(text))) add(m.index, m.index + m[0].length, 'otroid');
  }
  if (cat === 'tel'){
    re = /(?<![\d.,])(?:(?:\+|00)34[\s.\-]?)?[6-9]\d{2}(?:[\s.\-]?\d{3}[\s.\-]?\d{3}|[\s.\-]?\d{2}[\s.\-]?\d{2}[\s.\-]?\d{2})(?!\d|,\d)/g;
    while ((m = re.exec(text))) add(m.index, m.index + m[0].length, 'tel', m[0].replace(/\D/g, '').replace(/^(0034|34)(?=\d{9}$)/, ''));
  }
  if (cat === 'matricula'){
    re = /(?<![A-Za-z0-9])\d{4}[\s-]?[BCDFGHJKLMNPRSTVWXYZ]{3}(?![A-Za-z0-9])/g;
    while ((m = re.exec(text))) add(m.index, m.index + m[0].length, 'matricula', m[0].replace(/[\s-]/g, ''));
  }
}

/* Topónimos reales que empiezan por un nombre de pila. Escritos completos y sin tratamiento no son personas. */
var AN_TOPONIMOS = ['SANTIAGO DE COMPOSTELA', 'SANTIAGO DE LA RIBERA', 'SANTIAGO DEL TEIDE', 'SANTIAGO DE ALCANTARA', 'SANTIAGO DEL CAMPO',
  'SANTIAGO DE CALATRAVA', 'SANTIAGO DE LA ESPADA', 'SANTIAGO DEL COLLADO', 'SANTIAGO DE CUBA', 'SANTIAGO DE CHILE'];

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

/* ANONIMIZA · © 2026 Manuel Barrera Anglada · SPDX-License-Identifier: EUPL-1.2 */
/* ---------- Motor universal: Unicode, detección estructural y resolución. Sin DOM y sin listas de ningún idioma ---------- */
var AN_CATS = {
  csv:       {label: 'Firmas y códigos de verificación (CSV)', ph: 'CODIGO'},
  nif:       {label: 'NIF, NIE y CIF', ph: 'NIF'},
  iban:      {label: 'Cuentas bancarias', ph: 'CUENTA'},
  email:     {label: 'Correos electrónicos', ph: 'EMAIL'},
  tel:       {label: 'Teléfonos', ph: 'TELEFONO'},
  dato:      {label: 'Dato (genérico)', ph: 'DATO'},
  ref:       {label: 'Números de expediente, registro, entrada y salida', ph: 'REF'},
  otroid:    {label: 'Otros identificadores (catastro, Seguridad Social)', ph: 'ID'},
  matricula: {label: 'Matrículas', ph: 'MATRICULA'},
  dir:       {label: 'Domicilios', ph: 'DIRECCION'},
  empresa:   {label: 'Empresas', ph: 'EMPRESA'},
  persona:   {label: 'Nombres de persona', ph: 'PERSONA'}
};
var AN_ORDER = ['csv', 'iban', 'nif', 'ref', 'otroid', 'email', 'tel', 'matricula', 'dir', 'empresa', 'persona'];

function anNorm(s){ return s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim().toUpperCase(); }
function anEsc(s){ return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

/* Letras Unicode. Quedan fuera ª y º (categoría Lo) para no confundir ordinales y abreviaturas con nombres */
var AN_LET = '\\p{Lu}\\p{Lt}\\p{Ll}\\p{M}';
var AN_NOLETRA = '(?<![' + AN_LET + '])';

var AN_CODIGO = /(?<![A-Za-z0-9])(?=[A-Z0-9-]*\d)(?=[A-Z0-9-]*[A-Z])[A-Z0-9]{4,}(?:-[A-Z0-9]{3,}){2,}(?![A-Za-z0-9])/g;

/* Combina los perfiles en el orden pedido («es» siempre primero) y compila sus expresiones. Determinista y con caché. */
var AN_COMBINA = {es: ['es'], gl: ['es', 'gl'], ca: ['es', 'ca'], va: ['es', 'va'], eu: ['es', 'eu'], oc: ['es', 'oc'], en: ['en'], fr: ['fr']};
/* Perfiles que releen el documento en la detección complementaria (solo proponen candidatos) */
var AN_COMPLEMENTA = {es: ['gl', 'ca', 'va', 'eu', 'oc'], gl: ['es', 'ca', 'va', 'eu', 'oc'], ca: ['es', 'gl', 'va', 'eu', 'oc'], va: ['es', 'gl', 'ca', 'eu', 'oc'], eu: ['es', 'gl', 'ca', 'va', 'oc'], oc: ['es', 'gl', 'ca', 'va', 'eu'], en: ['es', 'fr'], fr: ['es', 'en']};
/* Identificadores territoriales adicionales por perfil (territorio_ext.js). El territorio español está siempre activo. */
var AN_TERR = {en: ['gb', 'us'], fr: ['fr'], es: ['gb', 'us', 'fr'], gl: ['gb', 'us', 'fr'], ca: ['gb', 'us', 'fr'], va: ['gb', 'us', 'fr'], eu: ['gb', 'us', 'fr'], oc: ['gb', 'us', 'fr']};
var AN_CACHE = {};
var AN_WORD = "[\\p{Lu}\\p{Lt}][" + AN_LET + "0-9&'’·\\-]*\\.?";
/* Palabra de nombre: empieza en mayúscula, admite apóstrofo, punto volado y guion internos (O'Connor, Gal·la, d’Ors) y se toma entera */
var AN_TOK = "(?:[dl]['’ʼ])?[\\p{Lu}\\p{Lt}]\\p{M}*(?:['’ʼ·‐‑\\-]?[" + AN_LET + "])+(?![" + AN_LET + "])";
/* Iniciales tras un tratamiento (D. J. M. García); se excluye «N.I.» de D.N.I. */
var AN_INI = '(?:(?!N\\.\\s?I\\.|D\\.)[\\p{Lu}]\\.\\s?){0,3}';
var AN_MAX_MAYUS = 5; /* en texto todo en mayúsculas no se distingue dónde acaba el nombre */

function anPerfil(id){
  id = AN_COMBINA.hasOwnProperty(id) ? id : 'es';
  if (AN_CACHE[id]) return AN_CACHE[id];
  var ps = AN_COMBINA[id].map(function(k){ return AN_PERFILES[k]; });
  var junta = function(campo){ var v = {}, r = []; ps.forEach(function(p){ (p[campo] || []).forEach(function(x){ if (!v.hasOwnProperty(x)){ v[x] = 1; r.push(x); } }); }); return r; };
  var alt = function(campo){ return '(?:' + junta(campo).join('|') + ')'; };
  var minus = junta('particulas'), part = '(?:' + minus.concat(minus.map(function(x){ return x.toUpperCase(); })).join('|') + ')';
  var seq = AN_TOK + '(?:\\s+(?:' + part + '\\s+){0,3}' + AN_TOK + '){0,15}';
  var sep = junta('separadores');
  var P = {id: id, terr: AN_TERR[id] || [], noper: junta('noper'), stop: junta('stop'), lugar: junta('lugar'), toponimos: AN_TOPONIMOS, nombres: {},
    corte: junta('corte'), comunes: junta('comunes'), rol: junta('rol'), apForma: junta('apellidosForma'), palForma: junta('palabrasForma'), sinDebil: junta('sinDebil')};
  var DEB = junta('debiles');
  P.reDeb = DEB.length ? new RegExp(AN_NOLETRA + '(?:' + DEB.join('|') + ')\\s+(' + seq + ')', 'gu') : null;
  P.reDet = new RegExp('(?:^|[^\\p{L}\\p{M}])(?:(?:' + junta('determinantes').join('|') + ')\\s+|[dl][\'’]\\s*)$', 'iu');
  P.reEnt = new RegExp('(?:' + junta('entidades').join('|') + ')\\s+(?:(?:de|del)\\s+|d[\'’]\\s*)$', 'i');
  ps.forEach(function(p){ p.nombres.split(/\s+/).forEach(function(k){ if (k) P.nombres[k] = 1; }); });
  /* declinación: solo los perfiles que declaran sufijos */
  P.raices = {}; ps.forEach(function(p){ (p.raices || '').split(/\s+/).forEach(function(k){ if (k) P.raices[k] = 1; }); });
  var porLargo = function(l){ return l.slice().sort(function(a, b){ return b.length - a.length; }); };
  P.sufV = porLargo(junta('sufijosV')); P.sufC = porLargo(junta('sufijosC')); P.declina = P.sufV.length + P.sufC.length > 0;
  P.colas = junta('colas');
  P.rePart = new RegExp('^' + part + '$');
  P.reSep = new RegExp('\\s+(?:' + sep.concat(sep.map(function(x){ return x.toUpperCase(); })).join('|') + ')\\s+', 'g');
  var NOINI = junta('noInicial'), INI = NOINI.length ? '(?:(?!N\\.\\s?I\\.|D\\.|' + NOINI.join('|') + ')[\\p{Lu}]\\.\\s?){0,3}' : AN_INI;
  P.rePerCue = new RegExp(AN_NOLETRA + alt('cues') + '\\s*(' + INI + seq + ')', 'gu');
  P.reSeq = new RegExp(AN_NOLETRA + seq, 'gu');
  var VIA = alt('vias');
  P.reDir = !junta('vias').length ? null : new RegExp('(?<![A-Za-zÁ-ÿ])' + VIA + '\\s+[A-ZÁÉÍÓÚÑa-záéíóúñ0-9][^,;:\\n()]{1,55}?,?\\s*(?:n[º°o]\\.?\\s*)?\\d{1,4}(?:[-–/]\\d{1,4}(?!\\d))?\\s?[A-Za-z]?(?![\\dA-Za-z])'
  + '(?:,?\\s*(?:(?:(?:' + junta('sufijosDir').join('|') + ')(?![A-Za-zÁ-ÿ])|\\d{1,2}\\s?[º°ª]\\s?[A-Za-z]?(?![A-Za-zÁ-ÿ])|[A-Z](?![A-Za-zÁ-ÿ\'’]))\\.?\\s*){1,3})?'
  + '(?:,?\\s*(?:C\\.?P\\.?\\s*)?(?:0[1-9]|[1-4]\\d|5[0-2])\\d{3}(?!\\d))?', 'g');
  var CUE_REF = alt('refs');
  var POS = junta('pospuestos');
  P.rePos = POS.length ? new RegExp(AN_NOLETRA + '(' + AN_TOK + '(?:\\s+(?:' + part + '\\s+){0,3}' + AN_TOK + '){0,6}?)\\s+(?:' + POS.join('|') + ')(?![' + AN_LET + '])', 'gu') : null;
  var VP = junta('viasPos');
  P.reDirPos = VP.length ? new RegExp(AN_NOLETRA + '(?:' + AN_TOK + '\\s+){1,4}?(?:' + VP.join('|') + '),?\\s*\\d{1,4}(?![\\dA-Za-z])'
    + '(?:,?\\s*(?:(?:' + junta('sufijosDir').join('|') + ')(?![A-Za-zÁ-ÿ])\\.?\\s*){1,3})?(?:,?\\s*(?:0[1-9]|[1-4]\\d|5[0-2])\\d{3}(?!\\d))?', 'gu') : null;
  P.reRef = new RegExp('(?<![A-Za-zÁ-ÿ])' + CUE_REF + '[\\s:.\\-–]*(?:n\\.?[º°o]\\.?|n[úu]m\\.?|n[úu]mero)?[\\s:.\\-–]*((?=[A-Za-z0-9./\\-_]*\\d)[A-Za-z0-9][A-Za-z0-9./\\-_]{1,30})', 'g');
  var LEGAL = alt('formas');
  var CONS = ['de', 'del', 'la', 'las', 'los', 'y', 'e', 'i', 'da', 'das', 'do', 'dos'].concat(junta('conectores').filter(function(x){ return x.length > 1 || x === '&'; }).map(function(x){ return x === '&' ? '&' : anEsc(x); }));
  CONS = CONS.filter(function(x, i){ return CONS.indexOf(x) === i; });
  var ESTRICTA = ps.some(function(p){ return p.empStrict; }), NOFORMA = ESTRICTA ? '(?!(?:' + LEGAL + ')(?![' + AN_LET + '0-9]))' : '';
  P.reEmp = new RegExp('(?<![' + AN_LET + '0-9])(' + AN_WORD + '(?:\\s+(?:(?:' + CONS.join('|') + ')\\s+)?' + NOFORMA + AN_WORD + '){0,6})\\s*,?\\s*(' + LEGAL + ')(?![' + AN_LET + '0-9])', 'gu');
  P.reNss = !junta('nss').length ? null : new RegExp(alt('nss') + '[^\\d\\n]{0,25}?((?:\\d{2}[\\s\\/-]?\\d{8}[\\s\\/-]?\\d{2})|(?:\\d{3,7}))(?!\\d)', 'g');
  P.firma = new RegExp('(' + junta('firma').join('|') + ')', 'i');
  /* ANO-005: rótulos de persona, nombres en minúsculas, abreviaturas y domicilios con vía en minúscula */
  var palabras = function(campo){ var v = {}; ps.forEach(function(p){ (p[campo] || '').split(/\s+/).forEach(function(k){ if (k) v[k] = 1; }); }); return v; };
  var TERM = junta('terminaciones'); P.reNoApellido = TERM.length ? new RegExp('(?:' + TERM.join('|') + ')$', 'iu') : null;
  P.nopersona = palabras('nopersona'); P.finMin = palabras('finMin');
  var ROL = junta('roles');
  P.reRol = ROL.length ? new RegExp(AN_NOLETRA + '(?:' + ROL.join('|') + ')(?:\\s+(?:' + junta('copulas').join('|') + ')\\s+|\\s*:\\s*|\\s*,\\s+)(' + seq + ')', 'gu') : null;
  var TMIN = '[\\p{Ll}][\\p{Ll}\\p{M}\'’·\\-]+', CM = junta('cuesMin');
  P.reMin = CM.length ? new RegExp(AN_NOLETRA + '(?:' + CM.join('|') + ')[ \\t]*(' + TMIN + '(?:[ \\t]+' + TMIN + '){0,7})', 'gu') : null;
  P.reEnum = junta('enumera').length ? new RegExp('(?:^|[^\\p{L}])(?:' + junta('enumera').join('|') + ')\\s*$', 'iu') : null;
  var VM = junta('viasMin');
  P.reDirMin = VM.length ? new RegExp('(?<![' + AN_LET + '])(?:' + VM.join('|') + ')(?![' + AN_LET + '])[ \\t]*([^,;:\\n()\\[\\]]{1,45}?),?[ \\t]*((?:(?:n\\.?[º°o]\\.?|n[úu]m\\.?|n[úu]mero)[ \\t]*)?)(?:\\d{1,4}(?!\\d)(?:[ \\t]?[A-Za-z](?![' + AN_LET + ']))?|s\\/n(?![' + AN_LET + ']))'
    + '((?:,?[ \\t]*(?:(?:' + junta('sufijosDir').join('|') + '|\\d{1,2}[ \\t]?[º°ª](?:[ \\t]?[A-Za-z](?![' + AN_LET + ']))?|[A-Z](?![' + AN_LET + '0-9\\/\'’]))\\.?(?![' + AN_LET + '])(?:[ \\t]*\\d{1,3}(?!\\d))?[ \\t]*){0,3}))'
    + '(,?[ \\t]*(?:C\\.?P\\.?[ \\t]*)?(?:0[1-9]|[1-4]\\d|5[0-2])\\d{3}(?!\\d))?', 'giu') : null;
  var DN = junta('dirNum'); P.reDirNum = DN.length ? new RegExp('(?<![\\p{L}\\p{M}\\d])(?:' + DN.join('|') + ')', 'giu') : null;
  var POSE = junta('posesivo'); P.rePose = POSE.length ? new RegExp('(?:' + POSE.join('|') + ')$', 'iu') : null;
  P.reCtxDir = junta('ctxDir').length ? new RegExp('(?:' + junta('ctxDir').join('|') + ')[\\s:]*(?:(?:la|el)\\s+)?$', 'iu') : null;
  /* ANO-006: integridad de domicilios y campos separados de nombre y apellidos */
  P.reUnidad = new RegExp('^[ \\t]*(?:(?:' + junta('unidades').join('|') + ')(?![' + AN_LET + '])|[€%$])', 'iu');
  P.noDir = palabras('noDir');
  P.comunNombre = palabras('comunNombre');
  P.reDirSin = junta('ctxDir').length && junta('vias').concat(junta('viasMin')).length ? new RegExp('(?:' + junta('ctxDir').join('|') + ')[ \\t]*:?[ \\t]*(?:(?:la|el)[ \\t]+)?((?:' + junta('vias').concat(junta('viasMin')).join('|') + ')[ \\t]+(?:(?:dera|deth|der|des|de|del|da|do|d[\'’]|la|las|los|el)[ \\t]*){0,3}\\p{Lu}[\\p{L}\\p{M}\'’·\\-]*(?:[ \\t]+(?:(?:dera|deth|der|des|de|del|da|do|la|las|los|el|y|i|e)[ \\t]+){0,2}\\p{Lu}[\\p{L}\\p{M}\'’·\\-]*){0,5})', 'giu') : null;
  var campos = function(k){ var r = []; ps.forEach(function(p){ if (p.campos && p.campos[k]) r.push(p.campos[k]); }); return r; };
  var CN = campos('nombre'), CA = campos('apellido'), CC = campos('completo');
  var TODOS = CC.concat(CA, CN);
  P.reCampo = TODOS.length ? new RegExp('(?<![' + AN_LET + '0-9])(?:(' + CC.join('|') + ')|(' + CA.join('|') + ')|(' + CN.join('|') + '))[ \\t]*:[ \\t]*', 'giu') : null;
  P.reCampoSolo = TODOS.length ? new RegExp('^\\s*(?:(' + CC.join('|') + ')|(' + CA.join('|') + ')|(' + CN.join('|') + '))\\s*:?\\s*$', 'iu') : null;
  P.reCampoDentro = TODOS.length ? new RegExp('(?<![' + AN_LET + '])(?:' + TODOS.join('|') + ')[ \\t]*:', 'iu') : null;
  AN_CACHE[id] = P;
  return P;
}

function anTrimSeq(seq, P){
  var toks = seq.split(/\s+/);
  while (toks.length && P.rePart.test(toks[toks.length - 1])) toks.pop();
  while (toks.length && P.stop.indexOf(anNorm(toks[0])) >= 0) toks.shift();
  return toks.join(' ');
}
/* Recorta, sobre el propio texto, una secuencia en mayúsculas a AN_MAX_MAYUS palabras de nombre */
function anAcota(seq, P){
  if (seq !== seq.toUpperCase()) return seq;
  var re = /\S+/g, m, n = 0;
  while ((m = re.exec(seq))) if (!P.rePart.test(m[0]) && ++n === AN_MAX_MAYUS) return seq.slice(0, m.index + m[0].length);
  return seq;
}
function anEsNombre(tok, P){
  if (P.nombres.hasOwnProperty(anNorm(tok).toLowerCase().split('-')[0])) return true;
  if (!P.declina) return false;
  var r = anRaiz(tok, P);
  return r > 0 && P.nombres.hasOwnProperty(anNorm(tok.slice(0, r)).toLowerCase());
}
/* Longitud de la raíz de una forma declinada, o 0. Solo se separa el sufijo si la raíz es conocida (nombre,
   apellido de la lista o palabra ya detectada en el documento) y la palabra completa no lo es: ante la duda no se corta. */
function anRaiz(tok, P, extra){
  if (!P.declina) return 0;
  var sabe = function(w){ var k = anNorm(w).toLowerCase(); return P.nombres.hasOwnProperty(k) || P.raices.hasOwnProperty(k) || !!(extra && extra.hasOwnProperty(k)); };
  var base = anNorm(tok).toLowerCase();
  if (P.nombres.hasOwnProperty(base) || P.raices.hasOwnProperty(base)) return 0;
  var low = tok.toLowerCase(), listas = [[P.sufV, true], [P.sufC, false]];
  for (var i = 0; i < 2; i++) for (var j = 0; j < listas[i][0].length; j++){
    var s = listas[i][0][j], n = tok.length - s.length;
    if (n < 3 || low.slice(n) !== s) continue;
    if (/[aeiou]$/.test(anNorm(tok.slice(0, n)).toLowerCase()) !== listas[i][1]) continue;
    if (sabe(tok.slice(0, n))) return n;
  }
  return 0;
}
/* Recorta las personas detectadas: quita el sufijo de declinación y el tratamiento con mayúscula, y separa dos
   personas contiguas cuando la primera lleva sufijo y sigue un nombre de pila */
function anDeclina(text, x, P, extra){
  var re = /\S+/g, m, toks = [], res = [], ini = 0, i;
  var t = text.slice(x.s, x.e);
  while ((m = re.exec(t))) toks.push({t: m[0], s: m.index});
  while (toks.length && (P.rePart.test(toks[toks.length - 1].t) || P.colas.indexOf(anNorm(toks[toks.length - 1].t)) >= 0)) toks.pop();
  var mete = function(a, b){ var s = x.s + toks[a].s, e = x.s + b; res.push({s: s, e: e, cat: 'persona', val: anNorm(text.slice(s, e))}); };
  for (i = 0; i < toks.length; i++){
    var r = anRaiz(toks[i].t, P, extra), ultimo = i === toks.length - 1;
    if (ultimo) mete(ini, toks[i].s + (r || toks[i].t.length));
    else if (r && anEsNombre(toks[i + 1].t, P)){ mete(ini, toks[i].s + r); ini = i + 1; }
  }
  return res;
}
/* Parte una secuencia en tramos [inicio, texto] cuando une a dos personas */
function anPartir(seq, P){
  var re = new RegExp(P.reSep.source, 'g'), m, ult = 0, res = [];
  var llenas = function(t){ return t.split(/\s+/).filter(function(w){ return w && !P.rePart.test(w); }).length; };
  while ((m = re.exec(seq))){
    var a = seq.slice(ult, m.index), b = seq.slice(m.index + m[0].length);
    /* «Pedro y Luis Martín Rey»: un nombre de pila solo seguido de otro nombre completo son dos personas */
    var solo = llenas(a) === 1 && anEsNombre(a.trim(), P);
    if (solo && b.split(/\s+/).some(function(w){ var k = anNorm(w); return !P.rePart.test(w) && [P.noper, P.lugar, P.rol, P.corte, P.stop].some(function(l){ return l.indexOf(k) >= 0; }); })) solo = false;
    if ((llenas(a) >= 2 || solo) && llenas(b) >= 2 && anEsNombre(b.split(/\s+/)[0], P)){ res.push([ult, a, solo]); ult = m.index + m[0].length; }
  }
  res.push([ult, seq.slice(ult)]);
  return res;
}

/* Corta una secuencia en los verbos y rótulos que no forman parte de un nombre. Devuelve tramos [inicio, texto] */
function anCortes(seq, P){
  var re = /\S+/g, m, ult = 0, n = 0, res = [];
  while ((m = re.exec(seq))){
    if (n && P.corte.indexOf(anNorm(m[0]).replace(/\.$/, '')) >= 0){
      res.push([ult, seq.slice(ult, m.index).replace(/\s+$/, ''), true]); ult = m.index + m[0].length; n = 0;
      while (/\s/.test(seq.charAt(ult))) ult++;
      re.lastIndex = ult;
    } else n++;
  }
  if (ult < seq.length) res.push([ult, seq.slice(ult)]);
  return res;
}

/* Vista de detección: sin guiones invisibles y con las palabras partidas a final de línea recompuestas.
   Solo une a través de un único salto de línea precedido de guion. map[i] = posición en el original. */
function anVista(text){
  var re = /[\u00AD\u200B-\u200D\u2060\uFEFF]|(?<=\p{L}\p{M}*)[-‐‑][^\S\n]*\n[^\S\n]*(?=\p{Ll})|(?<=\p{L}\p{M}*[-‐‑])[^\S\n]*\n[^\S\n]*(?=\p{Lu})/gu;
  var m, t = '', map = [], ult = 0, i;
  while ((m = re.exec(text))){
    for (i = ult; i < m.index; i++) map.push(i);
    t += text.slice(ult, m.index); ult = m.index + m[0].length;
  }
  if (!ult && t === '') return {t: text, map: null};
  for (i = ult; i < text.length; i++) map.push(i);
  return {t: t + text.slice(ult), map: map};
}

/* Posición (en caracteres) donde empieza un nombre sin tratamiento dentro de la secuencia, o -1.
   El nombre de pila no tiene por qué ser la primera palabra («Ayer Juan Pérez»). */
function anInicioNombre(seq, P, minimo){
  var re = /\S+/g, m, toks = [];
  while ((m = re.exec(seq))) toks.push({t: m[0], s: m.index});
  for (var i = 0; i < toks.length; i++){
    if (P.rePart.test(toks[i].t) || !anEsNombre(toks[i].t, P)) continue;
    if (toks.length - i < (minimo || 2)) return -1;
    if (toks[i + 1] && P.noper.indexOf(anNorm(toks[i + 1].t)) >= 0) return -1;
    for (var j = 0; j < i; j++) if (P.lugar.indexOf(anNorm(toks[j].t)) >= 0) return -1;
    return toks[i].s;
  }
  return -1;
}

/* Palabra que impide tratar una secuencia como nombre de persona (organismos, cargos, condiciones) */
function anNoPersona(w, P){
  var k = anNorm(w);
  return !!P.nopersona[k] || [P.noper, P.lugar, P.stop, P.rol].some(function(l){ return l.indexOf(k) >= 0; });
}
/* Candidatos de revisión: palabras con mayúscula que siguen visibles justo después de una persona ocultada,
   separadas de ella por un verbo, un rótulo o un identificador. Nunca se sustituyen solas. */
function anVecinos(txt, P){
  var res = [], m;
  var re = /\[(?:PERSONA|APELLIDO)_\d+\]((?:[ \t,;:]+(?:\[(?:NIF|ID)_\d+\]|[\p{L}.]+(?=[ \t,;:]+)))*?)[ \t,;:]+((?:\p{Lu}\p{Ll}[\p{L}\p{M}'’·\-]*)(?:[ \t]+(?:(?:de|del|la)[ \t]+)?\p{Lu}\p{Ll}[\p{L}\p{M}'’·\-]*){0,3})/gu;
  while ((m = re.exec(txt))){
    var hueco = m[1].split(/[ \t,;:]+/).filter(Boolean);
    if (!hueco.length || hueco.length > 4) continue;
    if (!hueco.some(function(w){ return /^\[/.test(w) || P.corte.indexOf(anNorm(w).replace(/\.$/, '')) >= 0; })) continue;
    var ws = m[2].split(/\s+/);
    while (ws.length && (P.rePart.test(ws[0]) || anNoPersona(ws[0], P) || P.corte.indexOf(anNorm(ws[0])) >= 0)) ws.shift();
    if (!ws.length || ws.some(function(w){ return !P.rePart.test(w) && anNoPersona(w, P); })) continue;
    res.push({cat: 'persona', orig: ws.join(' ')});
  }
  return res;
}
/* Un domicilio no puede arrastrar importes, cantidades ni frases. Devuelve el tramo admisible de [s, e) o null */
function anDirAcota(text, s, e, P){
  for (var v = 0; v < 4; v++){
    var t = text.slice(s, e).replace(/[\s,.;]+$/, ''); e = s + t.length;
    var tras = text.slice(e, e + 24), cifra = /\d$/.test(t);
    if (!(cifra && (/^[.,]\d/.test(tras) || P.reUnidad.test(tras)))) break;
    var corte = t.search(/,[^,]*$/);
    if (corte < 0 || !/\d/.test(t.slice(0, corte))) return null;
    e = s + corte;
  }
  var d = text.slice(s, e), mayus = d === d.toUpperCase();
  /* fin de frase dentro del tramo («calle Mayor. Importe 300») */
  var re = /([\p{L}\p{M}]{3,})\.[ \t]+(?=\p{Lu})/gu, m;
  while ((m = re.exec(d))) if (!/^(?:sta|sto|dra|ntra|ntro|sra|mtro|gral|avda|prof|cdte|fco|urb|pza|ctra|izda|izq|dcha|esc|pta|blq|num|núm)$/i.test(m[1])) return null;
  var ws = d.split(/[\s,;]+/).slice(1);
  for (var i = 0; i < ws.length; i++){
    var w = ws[i].replace(/[.:]+$/, '');
    if (P.noDir[anNorm(w)] && (mayus || w === w.toLowerCase())) return null;
  }
  return [s, e];
}
/* Valor de un campo rotulado («Apellidos: …»): tramo [inicio, longitud] admisible como nombre, o null */
function anValorCampo(v, P){
  var m = /^[^\n\r\t,;:|/()\[\]\d.]*/.exec(v), lim = m ? m[0] : '';
  if (v.charAt(lim.length) === ':') lim = lim.replace(/\S+\s*$/, '');
  var re = /\S+/g, w, n = 0, fin = 0, ini = -1;
  while ((w = re.exec(lim))){
    var k = anNorm(w[0]), part = P.rePart.test(w[0]) || P.rePart.test(w[0].toLowerCase());
    if (part){ if (!n) break; continue; }
    if (!/^[\p{L}\p{M}'’·\-]{2,}$/u.test(w[0]) || anNoPersona(w[0], P) || P.corte.indexOf(k) >= 0 || P.finMin[k]) break;
    if (P.reCampoSolo && P.reCampoSolo.test(w[0])) break;
    if (ini < 0) ini = w.index;
    fin = w.index + w[0].length; if (++n === 4) break;
  }
  return n ? [ini, fin - ini] : null;
}
function anDetect(text, opt){
  opt = opt || {};
  var vista = anVista(text);
  if (vista.map) return anDetectPlano(vista.t, opt).map(function(x){ x.s = vista.map[x.s]; x.e = vista.map[x.e - 1] + 1; return x; });
  return anDetectPlano(text, opt);
}
function anDetectPlano(text, opt){
  var P = anPerfil(opt.perfil);
  var out = [], m, re, on = function(c){ return !opt.cats || opt.cats[c] !== false; };
  function duda(s, e, cat){ if (opt.cand) opt.cand.push({s: s, e: e, cat: cat, orig: text.slice(s, e)}); }
  function add(s, e, cat, val){
    if (cat === 'persona' && P.rePose){ var pm = P.rePose.exec(text.slice(s, e)); if (pm && e - s > pm[0].length + 1){ e -= pm[0].length; if (val !== undefined) val = anNorm(text.slice(s, e)); } }
    out.push({s: s, e: e, cat: cat, val: val === undefined ? text.slice(s, e) : val});
  }
  if (on('csv')){
    re = new RegExp(AN_CODIGO.source, 'g');
    while ((m = re.exec(text))) add(m.index, m.index + m[0].length, 'csv');
  }
  if (on('iban')){
    re = /(?<![A-Za-z0-9])[A-Z]{2}\d{2}(?:[ \-]?[A-Za-z0-9]{4}){2,7}(?:[ \-]?[A-Za-z0-9]{1,3})?(?![A-Za-z0-9])/g;
    while ((m = re.exec(text))){
      var cand = m[0], ok = anIbanOk(cand);
      if (!ok){ var c2 = cand.replace(/[ \-]?[A-Za-z0-9]{1,3}$/, ''); if (c2 !== cand && anIbanOk(c2)){ cand = c2; ok = true; } }
      if (!ok && /^[A-Z]{2}\d{2}/.test(cand) && /\bIBAN\b[^\n\d]{0,14}$/i.test(text.slice(Math.max(0, m.index - 24), m.index))) ok = true; /* con rótulo IBAN se oculta aunque el dígito de control no valide */
      if (ok) add(m.index, m.index + cand.length, 'iban');
    }
    anTerritorio('ccc', text, add);
  }
  if (on('nif')){
    anTerritorio('nif', text, add);
    if (P.terr.length) anTerrExt(P.terr, 'nif', text, add);
  }
  if (on('ref')){
    re = new RegExp(P.reRef.source, 'g');
    while ((m = re.exec(text))){
      var id = m[1].replace(/[.,;:\-\/_]+$/, '');
      if (id.length < 3 || !/\d/.test(id)) continue;
      var st2 = m.index + m[0].lastIndexOf(m[1]);
      add(st2, st2 + id.length, 'ref', id);
    }
    anTerritorio('refcod', text, add);
  }
  if (on('otroid')){
    anTerritorio('catastro', text, add);
    if (P.terr.length) anTerrExt(P.terr, 'otroid', text, add);
    if (P.reNss){
      re = new RegExp(P.reNss.source, 'g');
      while ((m = re.exec(text))){ var st3 = m.index + m[0].lastIndexOf(m[1]); add(st3, st3 + m[1].length, 'otroid'); }
    }
  }
  if (on('email')){
    re = /[\p{L}\p{M}0-9._%+\-]+@[\p{L}\p{M}0-9.\-]+\.[\p{L}\p{M}]{2,}/gu;
    while ((m = re.exec(text))) add(m.index, m.index + m[0].length, 'email', m[0].toLowerCase());
  }
  if (on('tel')){
    anTerritorio('tel', text, add);
    if (P.terr.length) anTerrExt(P.terr, 'tel', text, add);
  }
  if (on('matricula')){
    anTerritorio('matricula', text, add);
    if (P.terr.length) anTerrExt(P.terr, 'matricula', text, add);
  }
  if (on('dir') && P.reDir){
    re = new RegExp(P.reDir.source, 'g');
    while ((m = re.exec(text))){
      var r1 = anDirAcota(text, m.index, m.index + m[0].length, P);
      if (r1) add(r1[0], r1[1], 'dir', text.slice(r1[0], r1[1]).replace(/\s+/g, ' ').trim().toUpperCase());
      else re.lastIndex = m.index + 1;
    }
  }
  if (on('dir') && P.reDirNum){
    re = new RegExp(P.reDirNum.source, 'giu');
    while ((m = re.exec(text))){
      var rn = anDirAcota(text, m.index, m.index + m[0].length, P);
      if (rn) add(rn[0], rn[1], 'dir', text.slice(rn[0], rn[1]).replace(/\s+/g, ' ').trim().toUpperCase());
      else re.lastIndex = m.index + 1;
    }
  }
  if (on('dir') && P.reDirPos){
    re = new RegExp(P.reDirPos.source, 'gu');
    while ((m = re.exec(text))){
      var r2 = anDirAcota(text, m.index, m.index + m[0].length, P);
      if (r2) add(r2[0], r2[1], 'dir', text.slice(r2[0], r2[1]).replace(/\s+/g, ' ').toUpperCase());
    }
  }
  if (on('dir') && P.reDirMin){
    re = new RegExp(P.reDirMin.source, 'giu');
    while ((m = re.exec(text))){
      var ctx = P.reCtxDir && P.reCtxDir.test(text.slice(Math.max(0, m.index - 40), m.index));
      var propio = /^(?:(?:de|del|d['’]|la|las|los|el)[ \t]*)*[\p{Lu}\d]/u.test(m[1]), fuerte = !!(m[2] || (m[3] && /[\p{L}º°ª]/u.test(m[3])) || m[4]);
      var d1 = m[0].replace(/[\s,.]+$/, '').replace(/(?:[\s,]+[a-zy])+$/, '').replace(/[\s,.]+$/, '');
      var r3 = anDirAcota(text, m.index, m.index + d1.length, P);
      if (!r3){ re.lastIndex = m.index + 1; continue; }
      d1 = text.slice(r3[0], r3[1]);
      /* no desplaza un domicilio ya detectado: solo lo amplía si empieza en el mismo punto */
      var ini = m.index, fin1 = ini + d1.length;
      var choca = out.some(function(x){ return x.cat === 'dir' && x.s < fin1 && x.e > ini && !(x.s === ini && x.e < fin1); });
      if (ctx || (propio && fuerte)){ if (!choca) add(ini, fin1, 'dir', d1.replace(/\s+/g, ' ').toUpperCase()); }
      else if (propio && /^[cap]\/|^calle|^avda|^avenida/iu.test(m[0])) duda(m.index, m.index + d1.length, 'dir');
      if (!ctx && !(propio && fuerte)) re.lastIndex = m.index + 1;
    }
  }
  /* domicilio rotulado sin número: se oculta la vía y su nombre */
  if (on('dir') && P.reDirSin){
    re = new RegExp(P.reDirSin.source, 'giu');
    while ((m = re.exec(text))){
      var vs = m.index + m[0].length - m[1].length, trozos2 = m[1].split(/[ \t]+/), k5 = 1;
      /* el nombre propio de la vía empieza en mayúscula y termina antes de la primera palabra ajena */
      while (k5 < trozos2.length && (/^\p{Lu}/u.test(trozos2[k5]) || /^(?:dera|deth|der|des|de|del|da|do|la|las|los|el|y|i|e)$/.test(trozos2[k5])) && !P.noDir[anNorm(trozos2[k5])]) k5++;
      while (k5 > 1 && !/^\p{Lu}/u.test(trozos2[k5 - 1])) k5--;
      if (k5 < 2) continue;
      var lv = new RegExp('^' + trozos2.slice(0, k5).map(anEsc).join('[ \\t]+')).exec(m[1]);
      if (out.some(function(x){ return x.cat === 'dir' && x.s < vs + lv[0].length && x.e > vs; })) continue;
      add(vs, vs + lv[0].length, 'dir', lv[0].replace(/\s+/g, ' ').toUpperCase());
    }
  }
  if (on('empresa')){
    re = new RegExp(P.reEmp.source, 'gu');
    while ((m = re.exec(text))){
      var name = anTrimSeq(m[1], P);
      if (!name) continue;
      var skip = m[1].length - m[1].replace(/^\s+/, '').length, startAt = m.index + m[0].indexOf(name, 0);
      var pegada = m[0].slice(m[1].length).indexOf(m[2]) === 0 && m[2].indexOf('.') < 0;
      if (pegada){
        var fin = m.index + m[0].length, pal = text.slice(Math.max(0, fin - 80), fin).match(/[\p{L}\p{M}·'’\-]+$/u), w = pal ? anNorm(pal[0]) : '';
        /* palabra corriente («LA EMPRESA», «MESA DE…»): se descarta solo si no arrastra otras palabras delante */
        if (P.palForma.indexOf(w) >= 0){
          var pr = name.split(/\s+/);
          if ((pr.length === 1 && /^[\p{Lu}]+$/u.test(pr[0])) || (pr.length > 1 && P.stop.indexOf(anNorm(pr[pr.length - 2])) >= 0 && anNorm(pr[pr.length - 3] || '') !== 'DE')) continue;
        }
        if (P.apForma.indexOf(w) >= 0){                          /* apellido conocido: se oculta como persona */
          if (on('persona')){
            var desde = fin - pal[0].length, cola = new RegExp('^' + P.reSeq.source.slice(AN_NOLETRA.length), 'u').exec(text.slice(desde));
            var ap = anCortes(cola[0], P)[0][1].split(/\s+/);
            while (ap.length && P.rePart.test(ap[ap.length - 1])) ap.pop();
            var loc2 = new RegExp('^' + ap.map(anEsc).join('\\s+')).exec(text.slice(desde));
            /* incluye también lo que precede («J. DE LA ROSA») */
            var hasta = loc2 ? desde + loc2[0].length : fin;
            anPartir(text.slice(startAt, hasta), P).forEach(function(q){
              add(startAt + q[0], startAt + q[0] + q[1].length, 'persona', anNorm(q[1])); out[out.length - 1].forma = true;
            });
            add(startAt, fin, 'persona', anNorm(text.slice(startAt, fin))); out[out.length - 1].forma = true;
          }
          continue;
        }
      }
      add(startAt, m.index + m[0].length, 'empresa', anNorm(name));
      if (pegada) out[out.length - 1].pegada = true;
    }
  }
  if (on('persona')){
    re = new RegExp(P.rePerCue.source, 'gu');
    while ((m = re.exec(text))){
      var seq = anTrimSeq(m[1], P);
      if (!seq || P.noper.indexOf(anNorm(seq.split(' ')[0])) >= 0) continue;
      if (/^se[ñn]or/i.test(m[0]) && P.rol.indexOf(anNorm(seq.split(' ')[0])) >= 0) continue;
      var st = m.index + m[0].lastIndexOf(m[1]);
      /* anTrimSeq normaliza los espacios: se localiza el tramo en el original admitiendo cualquier blanco */
      var loc = new RegExp(seq.split(' ').map(anEsc).join('\\s+')).exec(m[1]);
      if (!loc) continue;
      anPartir(anCortes(loc[0], P)[0][1], P).forEach(function(p){
        var q = anAcota(p[1], P), a0 = st + loc.index + p[0];
        add(a0, a0 + q.length, 'persona', anNorm(q));
      });
    }
    re = new RegExp(P.reSeq.source, 'gu');
    while ((m = re.exec(text))){
      var trozos = [];
      anPartir(m[0], P).forEach(function(p){ if (p[2]) { trozos.push([p[0], p[1], true]); return; } var cs = anCortes(p[1], P); cs.forEach(function(c){ trozos.push([p[0] + c[0], c[1], c[2] || cs.length > 1]); }); });
      trozos.forEach(function(p){
        /* si se ha cortado por un verbo o rótulo, un nombre de pila aislado se sigue ocultando */
        var minimo = p[2] ? 1 : 2, ini = anInicioNombre(p[1], P, minimo);
        if (ini < 0) return;
        var nom = anAcota(p[1].slice(ini), P).split(/\s+/);
        while (nom.length && P.rePart.test(nom[nom.length - 1])) nom.pop();
        if (nom.length < minimo) return;
        var tramo = new RegExp(nom.map(anEsc).join('\\s+')).exec(p[1].slice(ini)), a = m.index + p[0] + ini + tramo.index;
        /* topónimo conocido, o «Ayuntamiento de X de Y» sin más apellidos: no es una persona */
        if (P.toponimos.indexOf(anNorm(tramo[0])) >= 0 || (/^\S+\s+(?:de|del|DE|DEL)\s+(?:(?:la|las|los|LA|LAS|LOS)\s+)?\S+$/.test(tramo[0]) && P.reEnt.test(text.slice(Math.max(0, a - 40), a)))) return;
        add(a, a + tramo[0].length, 'persona', anNorm(tramo[0]));
      });
    }
    if (P.reDeb){
      re = new RegExp(P.reDeb.source, 'gu');
      while ((m = re.exec(text))){
        var s0 = m.index + m[0].length - m[1].length, t0 = anCortes(m[1], P)[0][1], w0 = t0.split(/\s+/);
        while (w0.length && P.rePart.test(w0[w0.length - 1])) w0.pop();
        if (!w0.length || P.sinDebil.indexOf(anNorm(w0[0])) >= 0 || P.lugar.indexOf(anNorm(w0[0])) >= 0) continue;
        if (!anEsNombre(w0[0], P)){
          /* abreviatura «d.» ante un nombre fuera de la lista: se oculta si no es una enumeración y hay señal de persona
             (va dentro de una frase o le sigue un verbo de persona); si no, queda como candidato para revisar */
          if (!/^[^\p{L}]?d\./u.test(m[0])) continue;
          var antes = text.slice(Math.max(0, m.index - 40), m.index), llenos = w0.filter(function(w){ return !P.rePart.test(w); });
          if (llenos.length < 2 || (P.reEnum && P.reEnum.test(antes)) || llenos.some(function(w){ return anNoPersona(w, P); })) continue;
          var tras = text.slice(s0 + m[1].indexOf(w0[w0.length - 1]) + w0[w0.length - 1].length).match(/^[\s,]*([\p{L}·]+)/u);
          var dentro = /\p{L}[,;]?[ \t]+$/u.test(text.slice(Math.max(0, m.index - 20), m.index));
          var verbo = tras && P.corte.indexOf(anNorm(tras[1])) >= 0;
          if (!dentro && !verbo){ duda(s0, s0 + w0.join(' ').length, 'persona'); continue; }
        }
        var l0 = new RegExp(w0.map(anEsc).join('\\s+')).exec(m[1]);
        anPartir(l0[0], P).forEach(function(p){ var q = anAcota(p[1], P); add(s0 + l0.index + p[0], s0 + l0.index + p[0] + q.length, 'persona', anNorm(q)); });
      }
    }
  }
  if (on('persona') && P.reRol){
    re = new RegExp(P.reRol.source, 'gu');
    while ((m = re.exec(text))){
      var sr = anTrimSeq(m[1], P);
      if (!sr) continue;
      var lr = new RegExp(sr.split(' ').map(anEsc).join('\\s+')).exec(m[1]);
      if (!lr || /\n/.test(lr[0])) continue;
      var a2 = m.index + m[0].length - m[1].length + lr.index, tr = anCortes(lr[0], P)[0][1].split(/\s+/);
      while (tr.length && P.rePart.test(tr[tr.length - 1])) tr.pop();
      var ll = tr.filter(function(w){ return !P.rePart.test(w); });
      if (!ll.length || ll.some(function(w){ return anNoPersona(w, P); })) continue;
      var lz = new RegExp(tr.map(anEsc).join('\\s+')).exec(lr[0]);
      if (ll.length < 2 || ll.length > 5){ if (ll.length === 1) duda(a2, a2 + lz[0].length, 'persona'); continue; }
      /* certeza: nombre de pila conocido, o ninguna palabra con terminación propia del vocabulario administrativo */
      if (!anEsNombre(ll[0], P) && ll.some(function(w){ return P.reNoApellido && P.reNoApellido.test(w); })){ duda(a2, a2 + lz[0].length, 'persona'); continue; }
      anPartir(lz[0], P).forEach(function(p){ add(a2 + p[0], a2 + p[0] + p[1].length, 'persona', anNorm(p[1])); });
    }
  }
  if (on('persona') && P.reMin){
    re = new RegExp(P.reMin.source, 'gu');
    while ((m = re.exec(text))){
      var s3 = m.index + m[0].length - m[1].length;
      /* «el don de gentes»: no es un tratamiento */
      if (/^don/i.test(m[0]) && P.reDet.test(text.slice(Math.max(0, m.index - 12), m.index))) continue;
      if (P.reEnum && P.reEnum.test(text.slice(Math.max(0, m.index - 40), m.index))) continue;
      var ws = m[1].split(/\s+/), toma = [], ap2 = 0, k2;
      for (k2 = 0; k2 < ws.length; k2++){
        var kk = anNorm(ws[k2]);
        if (P.rePart.test(ws[k2])){ if (!toma.length) break; toma.push(ws[k2]); continue; }
        if (P.corte.indexOf(kk) >= 0 || P.finMin[kk] || P.stop.indexOf(kk) >= 0 || P.rol.indexOf(kk) >= 0) break;
        if (!anEsNombre(ws[k2], P) || ap2){ if (ap2 === (toma.length && anEsNombre(toma[0], P) ? 2 : 3)) break; ap2++; }
        toma.push(ws[k2]);
      }
      while (toma.length && P.rePart.test(toma[toma.length - 1])) toma.pop();
      if (!toma.length) continue;
      var lm = new RegExp(toma.map(anEsc).join('\\s+')).exec(m[1]), a3 = s3 + lm.index;
      if (anEsNombre(toma[0], P)) add(a3, a3 + lm[0].length, 'persona', anNorm(lm[0]));
      else if (toma.length >= 2) duda(a3, a3 + lm[0].length, 'persona');
    }
  }
  if (on('persona') && P.rePos){
    re = new RegExp(P.rePos.source, 'gu');
    while ((m = re.exec(text))){
      var pal2 = m[1].split(/\s+/), salta = 0;
      var vacia = function(w){ var k = anNorm(w); return P.stop.indexOf(k) >= 0 || P.rol.indexOf(k) >= 0 || P.noper.indexOf(k) >= 0 || P.rePart.test(w); };
      while (pal2.length && vacia(pal2[0])){ salta++; pal2.shift(); }
      if (!pal2.length) continue;
      var l2 = new RegExp(pal2.map(anEsc).join('\\s+') + '$').exec(m[1]);
      anPartir(l2[0], P).forEach(function(p){ var a1 = m.index + l2.index + p[0]; add(a1, a1 + p[1].length, 'persona', anNorm(p[1])); });
    }
  }
  if (on('persona') && P.reCampo){
    re = new RegExp(P.reCampo.source, 'giu');
    var hayApellido = !!opt.hayApellido, campos2 = [];
    while ((m = re.exec(text))){
      var desde2 = m.index + m[0].length, vc = anValorCampo(text.slice(desde2, desde2 + 90), P);
      if (m[2]) hayApellido = true;
      if (vc) campos2.push({s: desde2 + vc[0], e: desde2 + vc[0] + vc[1], nom: !!m[3]});
    }
    campos2.forEach(function(c){
      var v = text.slice(c.s, c.e), w1 = v.split(/\s+/)[0];
      /* un «Nombre:» suelto con una palabra desconocida puede no ser de persona: queda como candidato */
      if (c.nom && !hayApellido && !anEsNombre(w1, P)) duda(c.s, c.e, 'persona'); else add(c.s, c.e, 'persona', anNorm(v));
    });
    /* ningún nombre detectado puede incluir el rótulo del campo siguiente */
    out = out.filter(function(x){
      if (x.cat !== 'persona') return true;
      var t = text.slice(x.s, Math.min(text.length, x.e + 24)), h = P.reCampoDentro.exec(t);
      if (!h || h.index >= x.e - x.s) return true;
      var q = t.slice(0, h.index).replace(/[\s,;|/\-]+$/, '');
      if (q.length < 2) return false;
      x.e = x.s + q.length; x.val = anNorm(q); return true;
    });
  }
  if (P.declina){
    var otras = out.filter(function(x){ return x.cat !== 'persona'; });
    out.filter(function(x){ return x.cat === 'persona'; }).forEach(function(x){ anDeclina(text, x, P, opt.raices).forEach(function(y){ otras.push(y); }); });
    out = otras;
  }
  /* dos personas detectadas que se solapan sin contenerse: se añade el tramo conjunto, para que al
     resolver no quede visible la parte que solo cubría una de ellas */
  var pers = out.filter(function(x){ return x.cat === 'persona'; }).sort(function(a, b){ return (a.s - b.s) || (b.e - a.e); }), u = null;
  pers.forEach(function(x){
    if (u && x.s < u.e){
      if (x.e > u.e){ u = {s: u.s, e: x.e, cat: 'persona', val: anNorm(text.slice(u.s, x.e))}; out.push(u); }
    } else u = x;
  });
  out = out.filter(function(e){ return !(e.pegada && out.some(function(p){ return p.cat === 'persona' && p.s <= e.s && p.e >= e.e && !out.some(function(q){ return q !== e && (q.cat === 'empresa' || q.cat === 'dir') && q.s < p.e && q.e > p.s; }); })); });
  out.filter(function(x){ return x.cat === 'persona'; }).forEach(function(p){
    out.filter(function(q){ return (q.cat === 'empresa' || q.cat === 'dir') && q.s > p.s && q.s < p.e; }).forEach(function(q){
      var t = text.slice(p.s, q.s).replace(/[\s,]+$/, '');
      while (/\s+\S+$/.test(t) && P.rePart.test(t.match(/\S+$/)[0])) t = t.replace(/\s+\S+$/, '');
      if (t.length > 1) add(p.s, p.s + t.length, 'persona', anNorm(t));
    });
  });
  return out;
}

/* Términos para propagar: nombre completo, apellidos sueltos, empresa sin forma jurídica */
function anAliases(cat, key, perfil){
  var P = anPerfil(perfil);
  var al = [key];
  if (cat === 'persona'){
    var t = key.split(' ').slice(1).filter(function(w){ return w.length >= 4 && !P.rePart.test(w) && P.noper.indexOf(w) < 0; });
    t.forEach(function(w){ al.push(w); });
  }
  return al;
}
/* Para cada letra base, todas sus formas precompuestas latinas (c: ç č ć…) */
var AN_VAR = (function(){
  var v = {};
  [[0xC0, 0x24F], [0x1E00, 0x1EFF]].forEach(function(r){
    for (var cp = r[0]; cp <= r[1]; cp++){
      var ch = String.fromCharCode(cp), d = ch.normalize('NFD'), base = d.charAt(0).toLowerCase();
      if (d.length > 1 && /^[a-z]$/.test(base)) v[base] = (v[base] || '') + ch.toLowerCase();
    }
  });
  return v;
})();
function anTermRe(term, P){
  var cola = '';
  if (P && P.declina){
    var l = /[aeiou]$/.test(term.toLowerCase()) ? P.sufV : P.sufC;
    cola = '(?:' + l.join('|') + ')?';
  }
  var body = anEsc(term.toLowerCase())
    .replace(/[a-z]/g, function(c){ return '[' + c + (AN_VAR[c] || '') + ']\\p{M}*'; })
    .replace(/['’ʼ]/g, "['’ʼ]").replace(/ /g, '\\s+');
  return new RegExp('(?<![\\p{L}\\p{M}\\p{N}@])(?<![\\p{L}\\p{N}]\\.)' + body + (cola ? '(?=' + cola + '(?![\\p{L}\\p{M}\\p{N}@])(?!\\.[\\p{L}\\p{N}]))' : '(?![\\p{L}\\p{M}\\p{N}@])(?!\\.[\\p{L}\\p{N}])'), 'giu');
}

var AN_PRI = {csv: 1, iban: 2, nif: 3, ref: 0.9, otroid: 3.6, email: 4, tel: 5, matricula: 6, dir: 7, empresa: 8, persona: 9, manual: 0};
function anResolve(list){
  list = list.slice().sort(function(a, b){ return (AN_PRI[a.cat] - AN_PRI[b.cat]) || ((b.e - b.s) - (a.e - a.s)) || (a.s - b.s); });
  var acc = [];
  list.forEach(function(x){
    for (var i = 0; i < acc.length; i++) if (x.s < acc[i].e && x.e > acc[i].s) return;
    acc.push(x);
  });
  return acc.sort(function(a, b){ return a.s - b.s; });
}

/* Exposición para pruebas en Node */
if (typeof module !== 'undefined' && module.exports) module.exports = {anValorCampo: anValorCampo, anVecinos: anVecinos, anDetect: anDetect, anResolve: anResolve, anAliases: anAliases, anTermRe: anTermRe, anNorm: anNorm, AN_FIRMA: anPerfil('es').firma, anPerfil: anPerfil, anIbanOk: anIbanOk, anVista: anVista, anCortes: anCortes, anCifOk: anCifOk, anRaiz: anRaiz, AN_COMBINA: AN_COMBINA, AN_CATS: AN_CATS, AN_ORDER: AN_ORDER};
