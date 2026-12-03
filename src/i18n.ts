export const LANGS = ['en', 'pt'] as const;
export type Lang = (typeof LANGS)[number];

export const HTML_LANG: Record<Lang, string> = { en: 'en', pt: 'pt-BR' };

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Internal link for a language: l('pt', '/troop') → '/pt/troop' (respects the deploy base). */
export function l(lang: Lang, path = '/') {
  const p = path.startsWith('/') ? path : `/${path}`;
  const prefixed = lang === 'en' ? p : `/pt${p === '/' ? '' : p}`;
  return `${BASE}${prefixed}` || '/';
}

/** Strip the base and /pt prefix from a pathname: '/pt/troop/panchi' → '/troop/panchi'. */
export function unlocalize(pathname: string) {
  let p = pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname;
  p = p.replace(/^\/pt(?=\/|$)/, '');
  return p.replace(/\/$/, '') || '/';
}

export function asset(path: string) {
  return `${BASE}${path.startsWith('/') ? path : `/${path}`}`;
}

const STRINGS = {
  en: {
    'nav.troop': 'The Troop',
    'nav.notes': 'Field Notes',
    'nav.about': 'About',
    'nav.search': 'Search',
    'nav.skip': 'Skip to content',
    'season.label': 'Season',
    'season.seca': 'Seca',
    'season.chuva': 'Chuva',
    'season.hint': 'Switch between the dry season (light) and the wet season (dark)',
    'lang.switch': 'Ler em português',
    'home.intro':
      "I'm Gus, a student at Georgia Tech from Goiânia, Brazil. I build panchi, a Python linear algebra library used by 400+ students, and keep field notes on what I learn.",
    'home.links.projects': 'Projects',
    'home.links.writing': 'Writing',
    'home.links.about': 'About',
    'home.recent': 'Recently observed',
    'home.troop': 'The troop',
    'home.troopAll': 'See the whole troop',
    'home.troopCount': 'See all {n}',
    'home.empty': 'Nothing logged yet. The first field notes are on their way.',
    'type.project': 'Project',
    'type.note': 'Note',
    'troop.title': 'The Troop',
    'troop.lede':
      'This is the whole troop so far, with field data on where each one lives and who uses it.',
    'troop.all': 'All',
    'troop.unsighted': 'Not yet sighted',
    'field.habitat': 'Habitat',
    'field.status': 'Status',
    'field.range': 'Range',
    'field.what': 'What it is',
    'field.links': 'Links',
    'field.first': 'First commit',
    'status.active': 'Active',
    'status.shipped': 'Shipped',
    'status.dormant': 'Dormant',
    'notes.title': 'Field Notes',
    'notes.lede': 'A logbook of things I worked out, newest first.',
    'notes.allTags': 'All',
    'notes.min': 'min',
    'notes.newer': 'Newer',
    'notes.older': 'Older',
    'notes.related': 'Related specimen',
    'notes.translation': 'This note is also available in Portuguese.',
    'notes.onlyOther': 'This note is only available in Portuguese.',
    'notes.empty': 'No entries yet.',
    'notes.draft': 'Draft',
    'about.title': 'About',
    'about.profile': 'Species profile',
    'about.common': 'Common name',
    'about.scientific': 'Scientific name',
    'about.range': 'Range',
    'about.habitat': 'Habitat',
    'about.behaviour': 'Behaviour',
    'about.status': 'Status',
    'about.bio': 'In plain words',
    'about.now': 'Currently',
    'about.contact': 'Contact',
    'search.placeholder': 'Search notes and projects…',
    'search.title': 'Field index',
    'search.unavailable': 'The search index is built with the site. Run `npm run build` and `npm run preview` to try it.',
    'search.none': 'No entries match.',
    'search.close': 'Close',
    'footer.made': 'Field journal of Gustavo Galvão',
    '404.title': 'This monkey swung to another branch.',
    '404.body': "The page you were looking for isn't here.",
    '404.home': 'Back to the opening plate',
  },
  pt: {
    'nav.troop': 'O Bando',
    'nav.notes': 'Notas de Campo',
    'nav.about': 'Sobre',
    'nav.search': 'Buscar',
    'nav.skip': 'Pular para o conteúdo',
    'season.label': 'Estação',
    'season.seca': 'Seca',
    'season.chuva': 'Chuva',
    'season.hint': 'Troca entre a seca (claro) e as chuvas (escuro)',
    'lang.switch': 'Read in English',
    'home.intro':
      'Sou o Gus, goianiense e estudante da Georgia Tech. Faço o panchi, uma biblioteca de álgebra linear em Python que mais de 400 alunos usam, e anoto aqui o que vou aprendendo pelo caminho.',
    'home.links.projects': 'Projetos',
    'home.links.writing': 'Textos',
    'home.links.about': 'Sobre',
    'home.recent': 'Avistados recentemente',
    'home.troop': 'O bando',
    'home.troopAll': 'Ver o bando inteiro',
    'home.troopCount': 'Ver todos os {n}',
    'home.empty': 'Nada por aqui ainda. As primeiras notas de campo já estão a caminho.',
    'type.project': 'Projeto',
    'type.note': 'Nota',
    'troop.title': 'O Bando',
    'troop.lede':
      'O bando inteiro até agora, com os dados de campo de cada um: onde vive e quem usa.',
    'troop.all': 'Todos',
    'troop.unsighted': 'Ainda não avistado',
    'field.habitat': 'Habitat',
    'field.status': 'Situação',
    'field.range': 'Alcance',
    'field.what': 'O que é',
    'field.links': 'Links',
    'field.first': 'Primeiro commit',
    'status.active': 'Ativo',
    'status.shipped': 'Lançado',
    'status.dormant': 'Em pausa',
    'notes.title': 'Notas de Campo',
    'notes.lede': 'Um diário do que fui descobrindo, do mais recente pro mais antigo.',
    'notes.allTags': 'Todas',
    'notes.min': 'min',
    'notes.newer': 'Mais recente',
    'notes.older': 'Anterior',
    'notes.related': 'Espécime relacionado',
    'notes.translation': 'Essa nota também tem versão em inglês.',
    'notes.onlyOther': 'Essa nota só existe em inglês.',
    'notes.empty': 'Nada por aqui ainda.',
    'notes.draft': 'Rascunho',
    'about.title': 'Sobre',
    'about.profile': 'Ficha da espécie',
    'about.common': 'Nome popular',
    'about.scientific': 'Nome científico',
    'about.range': 'Distribuição',
    'about.habitat': 'Habitat',
    'about.behaviour': 'Comportamento',
    'about.status': 'Situação',
    'about.bio': 'Sem rodeios',
    'about.now': 'Agora',
    'about.contact': 'Contato',
    'search.placeholder': 'Buscar notas e projetos…',
    'search.title': 'Índice de campo',
    'search.unavailable': 'O índice de busca é gerado junto com o site. Rode `npm run build` e `npm run preview` pra testar.',
    'search.none': 'Nada encontrado.',
    'search.close': 'Fechar',
    'footer.made': 'Diário de campo de Gustavo Galvão',
    '404.title': 'Esse macaco pulou pra outro galho.',
    '404.body': 'A página que você procurava não tá aqui.',
    '404.home': 'Voltar pra prancha de abertura',
  },
} as const;

export type Key = keyof (typeof STRINGS)['en'];
export const t = (lang: Lang, key: Key): string => STRINGS[lang][key];

export function formatDate(date: Date, lang: Lang) {
  // Mono, journal-style: 2026-08-28
  return date.toISOString().slice(0, 10);
}
