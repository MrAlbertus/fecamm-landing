// Tots els textos de la landing en un sol lloc, perquè es puguin revisar i canviar
// sense tocar el disseny.
//
// Regla: tot el que el briefing marca com a pendent, o que és una dada real que en una
// web de prova no es pot publicar (telèfons, correus, IBAN, Bizum, quotes), va amb
// `pendent` i surt a la pàgina amb una etiqueta [PENDENT] visible.

export const site = {
  nom: 'Federació Catalana de Malalties Minoritàries',
  sigles: 'FECAMM',
  lema: 'Connectem persones, impulsem solucions.',
  descripcio:
    'Més de 11.500 malalties minoritàries, una sola veu. Federació d’entitats de pacients i famílies de Catalunya.',
  idioma: 'ca',
};

export const menu = [
  { href: '#inici', text: 'Inici' },
  { href: '#qui-som', text: 'Qui som' },
  { href: '#accio', text: 'Acció' },
  { href: '#participa', text: 'Participa' },
  { href: '#contacte', text: 'Contacte' },
];

export const xifres = [
  { valor: '11.500+', etiqueta: 'malalties minoritàries' },
  { valor: '20', etiqueta: 'projectes', pendent: 'Al Drive hi ha 23 fitxes de projecte' },
  { valor: '1 €', etiqueta: 'quota simbòlica', pendent: 'Quota per confirmar amb Tresoreria' },
  { valor: '—', etiqueta: 'entitats federades', pendent: 'Nombre d’entitats per confirmar' },
];

export const quiSom = {
  missio: {
    titol: 'La nostra missió',
    text: 'Unir les entitats de pacients i famílies amb malalties minoritàries de Catalunya perquè tinguin una sola veu davant les institucions, la recerca i la societat.',
    pendent: 'Text provisional: substituir pel de “Continguts web v5”',
  },
  blocs: [
    {
      titol: 'Entitats federades',
      text: 'Associacions de pacients i famílies que comparteixen serveis, projectes i campanyes.',
      pendent: 'Llistat d’entitats',
    },
    {
      titol: 'Govern i transparència',
      text: 'Junta directiva, estatuts, comptes anuals i memòries d’activitat.',
      pendent: 'Documents de transparència',
    },
    {
      titol: 'Recursos',
      text: 'Presentació de la FECAMM, comunicats de premsa i pla estratègic.',
      pendent: 'Enllaços a la documentació (carpeta del Drive)',
    },
  ],
};

export const temesForts = [
  {
    id: 'dona',
    titol: 'FECAMM Dona',
    text: 'Les dones amb malalties minoritàries i les dones cuidadores, protagonistes 24/7. Inclou el llibre “Els 10 invisibles de les dones”.',
    to: 'teal',
  },
  {
    id: 'dol',
    titol: 'La mort i el dol',
    text: 'Acompanyar la mort i el dol des dels hospitals i les entitats, amb respecte i sense tabús.',
    to: 'navy',
  },
  {
    id: 'pacient',
    titol: 'El pacient, protagonista',
    text: 'La veu del pacient al centre de les decisions sobre salut, recerca i polítiques públiques.',
    to: 'blue',
    pendent: 'Títol per validar (“El pacient com a protagonista” o “soft power del pacient”)',
  },
];

// Presència institucional, projectes, campanyes i agenda són a src/content/ (editables des de /admin/).

export const participa = {
  soci: {
    titol: 'Fes-te soci/a',
    text: 'Una quota simbòlica per a persones, empreses i associacions. Com més som, més pes té la nostra veu.',
    tipus: ['Persona', 'Empresa', 'Associació'],
    pendent: 'Import i periodicitat de la quota',
  },
  empreses: {
    titol: 'Empreses col·laboradores',
    text: 'Patrocinis, voluntariat corporatiu i campanyes conjuntes.',
  },
  donacio: {
    titol: 'Fes una donació',
    text: 'Cada aportació es destina als projectes de la federació.',
    // Dades bancàries: mai reals en una web de prova.
    bizum: 'PENDENT',
    iban: 'PENDENT',
  },
};

export const preguntes = [
  {
    p: 'Què és una malaltia minoritària?',
    r: 'A la Unió Europea, una malaltia es considera minoritària (o rara) quan afecta menys de 5 de cada 10.000 persones.',
  },
  {
    p: 'Quantes malalties minoritàries hi ha?',
    r: 'La FECAMM parla de més de 11.500. Per a informació detallada de cada malaltia, consulta Orphanet.',
  },
  {
    p: 'Com em puc fer soci o sòcia?',
    r: 'Omple el formulari de l’apartat “Participa”. La quota és simbòlica i oberta a persones, empreses i associacions.',
  },
  {
    p: 'Com puc fer una donació?',
    r: 'Per Bizum o per transferència. Les dades bancàries es publicaran quan la Tresoreria les confirmi.',
  },
  {
    p: 'La meva entitat es pot federar?',
    r: 'Sí. Escriu-nos des de l’apartat “Contacte” i t’explicarem el procés.',
  },
  {
    p: 'Em podeu donar consell mèdic?',
    r: 'No. Aquest espai no dona consells mèdics ni recull dades de salut. Per a dubtes sobre la teva salut, parla amb el teu equip mèdic.',
  },
  {
    p: 'On trobo informació fiable?',
    r: 'A Orphanet, a EURORDIS (la federació europea) i al Canal Salut de la Generalitat.',
  },
];

export const fonts = [
  { nom: 'Orphanet', url: 'https://www.orpha.net/' },
  { nom: 'EURORDIS', url: 'https://www.eurordis.org/' },
  { nom: 'Rare Disease Day', url: 'https://www.rarediseaseday.org/' },
];
