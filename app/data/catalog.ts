export interface WorkEdition {
  lang: string;
  title: string;
  isbn: string;
}

export interface Work {
  id: string;
  title: string;
  author: string;
  shortAuthor?: string;
  year: number;
  pages: number;
  rating: number;
  genre: string;
  cover: string;
  fallback: string;
  backdrop?: string;
  popularRank?: number;
  synopsis: string;
  editions: WorkEdition[];
}

export interface Author {
  rank: number;
  name: string;
  work: string;
  readers: string;
  photo: string;
  wikiTitle: string;
  initials: string;
  tone: "navy" | "sepia" | "slate";
}

export interface RatingEntry {
  workId: string;
  date: string;
  score: number;
}

export interface NewsItem {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  source: string;
}

export const WORKS: Work[] = [
  {
    id: "brothers-karamazov",
    title: "The Brothers Karamazov",
    author: "Fyodor Dostoevsky",
    shortAuthor: "F. Dostoevsky",
    year: 1880,
    pages: 796,
    rating: 4.94,
    genre: "Philosophical novel",
    cover: "/assets/covers/brothers-karamazov.jpg",
    fallback: "/assets/covers/brothers-karamazov.jpg",
    backdrop: "/assets/backdrops/brothers-karamazov.jpg",
    popularRank: 1,
    synopsis:
      "Three estranged brothers—sensualist Dmitri, rationalist Ivan, and devout Alyosha—are drawn into a fatal family reckoning over faith, free will, and moral guilt.",
    editions: [
      { lang: "RU (Original)", title: "Братья Карамазовы", isbn: "978-5-389-06300-6" },
      { lang: "EN", title: "The Brothers Karamazov (Pevear & Volokhonsky)", isbn: "978-0-374-52837-9" },
      { lang: "FR", title: "Les Frères Karamazov", isbn: "978-2-07-036095-6" },
    ],
  },
  {
    id: "solaris",
    title: "Solaris",
    author: "Stanisław Lem",
    shortAuthor: "Stanisław Lem",
    year: 1961,
    pages: 204,
    rating: 4.79,
    genre: "Philosophical sci-fi",
    cover: "/assets/covers/solaris.jpg",
    fallback: "/assets/covers/solaris.svg",
    backdrop: "/assets/backdrops/solaris.jpg",
    popularRank: 2,
    synopsis:
      "Aboard a station orbiting a sentient oceanic planet, psychologists confront physical incarnations of their most guarded memories.",
    editions: [
      { lang: "PL (Original)", title: "Solaris", isbn: "978-83-08-05419-2" },
      { lang: "EN (Berkley)", title: "Solaris (trans. Kilmartin & Cox)", isbn: "0-425-04988-4" },
      { lang: "EN", title: "Solaris (trans. Bill Johnston)", isbn: "978-0-571-30633-6" },
    ],
  },
  {
    id: "dune",
    title: "Dune",
    author: "Frank Herbert",
    shortAuthor: "Frank Herbert",
    year: 1965,
    pages: 658,
    rating: 4.88,
    genre: "Epic science fiction",
    cover: "/assets/covers/dune.jpg",
    fallback: "/assets/covers/dune.jpg",
    backdrop: "/assets/backdrops/dune.jpg",
    popularRank: 3,
    synopsis:
      "Exiled to the desert world Arrakis, young Paul Atreides navigates imperial betrayal, scarce water, and prophetic ecology amid the spice trade.",
    editions: [
      { lang: "EN (Original)", title: "Dune (Chilton Books, 1965)", isbn: "978-0-441-17271-9" },
      { lang: "EN (50th Anniv.)", title: "Dune (Ace Trade Paperback)", isbn: "978-0-441-01359-3" },
      { lang: "FR", title: "Dune (trad. Michel Demuth)", isbn: "978-2-266-32048-1" },
    ],
  },
  {
    id: "austerlitz",
    title: "Austerlitz",
    author: "W.G. Sebald",
    shortAuthor: "W.G. Sebald",
    year: 2001,
    pages: 315,
    rating: 4.84,
    genre: "Historical fiction",
    cover: "/assets/covers/austerlitz.jpg",
    fallback: "/assets/covers/austerlitz.svg",
    backdrop: "/assets/backdrops/austerlitz.jpg",
    popularRank: 4,
    synopsis:
      "An architectural historian haunted by railway stations slowly uncovers his erased childhood and the buried memory of postwar Europe.",
    editions: [
      { lang: "DE (Original)", title: "Austerlitz", isbn: "978-3-596-14864-6" },
      { lang: "EN", title: "Austerlitz (trans. Anthea Bell)", isbn: "978-0-140-29799-7" },
    ],
  },
  {
    id: "blade-runner",
    title: "Do Androids Dream of Electric Sheep?",
    author: "Philip K. Dick",
    shortAuthor: "Philip K. Dick",
    year: 1968,
    pages: 210,
    rating: 4.76,
    genre: "Science fiction",
    cover: "/assets/covers/blade-runner.jpg",
    fallback: "/assets/covers/blade-runner.jpg",
    synopsis:
      "In a dust-choked post-war San Francisco, bounty hunter Rick Deckard tracks six rogue Nexus-6 androids while questioning the boundary between empathy and simulation.",
    editions: [
      { lang: "EN (Original)", title: "Do Androids Dream of Electric Sheep?", isbn: "978-0-345-40447-3" },
      { lang: "EN (Tie-in)", title: "Blade Runner (Ballantine / Del Rey)", isbn: "978-0-345-35047-3" },
    ],
  },
  {
    id: "the-great-gatsby",
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    shortAuthor: "F. Scott Fitzgerald",
    year: 1925,
    pages: 180,
    rating: 4.68,
    genre: "Modernist novel",
    cover: "/assets/covers/the-great-gatsby.jpg",
    fallback: "/assets/covers/the-great-gatsby.jpg",
    synopsis:
      "Across a glittering Long Island summer, Nick Carraway observes Jay Gatsby's obsessive reinvention and the hollow arithmetic of American wealth.",
    editions: [
      { lang: "EN (Original)", title: "The Great Gatsby (Scribner, 1925)", isbn: "978-0-7432-7356-5" },
      { lang: "EN (Oxford)", title: "The Great Gatsby (Oxford World's Classics)", isbn: "978-0-19-953640-5" },
    ],
  },
  {
    id: "the-time-machine",
    title: "The Time Machine",
    author: "H. G. Wells",
    shortAuthor: "H. G. Wells",
    year: 1895,
    pages: 118,
    rating: 4.54,
    genre: "Science fiction novella",
    cover: "/assets/covers/the-time-machine.jpg",
    fallback: "/assets/covers/the-time-machine.jpg",
    synopsis:
      "A Victorian inventor rides his brass engine to the year 802,701, encountering the fractured descendants of humanity and a silent, cooling earth.",
    editions: [
      { lang: "EN (Original)", title: "The Time Machine (Heinemann, 1895)", isbn: "978-0-14-143997-6" },
      { lang: "EN (Norton)", title: "The Time Machine (Norton Critical Edition)", isbn: "978-0-393-92794-8" },
    ],
  },
  {
    id: "the-maid",
    title: "The Maid",
    author: "Nita Prose",
    shortAuthor: "Nita Prose",
    year: 2022,
    pages: 304,
    rating: 4.18,
    genre: "Mystery novel",
    cover: "/assets/covers/the-maid.png",
    fallback: "/assets/covers/the-maid.png",
    synopsis:
      "Molly Gray, a meticulous hotel maid who reads people through the clues they leave behind, becomes the prime suspect after discovering a guest dead in his suite.",
    editions: [
      { lang: "EN (US)", title: "The Maid (Ballantine Books)", isbn: "978-0-593-35615-9" },
      { lang: "EN (UK)", title: "The Maid (HarperCollins)", isbn: "978-0-00-843576-9" },
    ],
  },
  {
    id: "rings-of-saturn",
    title: "The Rings of Saturn",
    author: "W.G. Sebald",
    shortAuthor: "W.G. Sebald",
    year: 1995,
    pages: 296,
    rating: 4.89,
    genre: "Literary travelogue",
    cover: "/assets/covers/rings-of-saturn.jpg",
    fallback: "/assets/covers/rings-of-saturn.svg",
    synopsis:
      "A meditative walking tour through coastal Suffolk that dissolves boundaries between travelogue, memory, and European history.",
    editions: [
      { lang: "DE (Original)", title: "Die Ringe des Saturn", isbn: "978-3-8218-4448-0" },
      { lang: "EN", title: "The Rings of Saturn (trans. Michael Hulse)", isbn: "978-0-8112-1413-1" },
      { lang: "FR", title: "Les Anneaux de Saturne", isbn: "978-2-07-042862-5" },
    ],
  },
  {
    id: "invisible-cities",
    title: "Invisible Cities",
    author: "Italo Calvino",
    shortAuthor: "Italo Calvino",
    year: 1972,
    pages: 165,
    rating: 4.86,
    genre: "Philosophical fiction",
    cover: "/assets/covers/invisible-cities.jpg",
    fallback: "/assets/covers/invisible-cities.svg",
    synopsis:
      "Marco Polo describes fifty-five imaginary cities to aging emperor Kublai Khan, mapping memory, desire, mirrors, and fragile architecture.",
    editions: [
      { lang: "IT (Original)", title: "Le città invisibili", isbn: "978-88-04-66838-1" },
      { lang: "EN", title: "Invisible Cities (trans. William Weaver)", isbn: "978-0-15-645380-6" },
      { lang: "PL", title: "Niewidzialne miasta", isbn: "978-83-62308-94-1" },
    ],
  },
  {
    id: "ficciones",
    title: "Ficciones",
    author: "Jorge Luis Borges",
    shortAuthor: "J.L. Borges",
    year: 1944,
    pages: 174,
    rating: 4.92,
    genre: "Speculative short stories",
    cover: "/assets/covers/ficciones.jpg",
    fallback: "/assets/covers/ficciones.svg",
    synopsis:
      "Infinite hexagonal libraries, forking gardens of time, and imagined encyclopedias that bend reality into serene geometric labyrinths.",
    editions: [
      { lang: "ES (Original)", title: "Ficciones", isbn: "978-84-206-7420-9" },
      { lang: "EN", title: "Ficciones (ed. Anthony Kerrigan)", isbn: "978-0-8021-3030-3" },
      { lang: "UK", title: "Вигадані історії", isbn: "978-966-97999-1-3" },
    ],
  },
  {
    id: "pedro-paramo",
    title: "Pedro Páramo",
    author: "Juan Rulfo",
    shortAuthor: "Juan Rulfo",
    year: 1955,
    pages: 128,
    rating: 4.78,
    genre: "Magical realism",
    cover: "/assets/covers/pedro-paramo.jpg",
    fallback: "/assets/covers/pedro-paramo.svg",
    synopsis:
      "Juan Preciado journeys to the sun-bleached ghost town of Comala to find his father, only to enter a chorus of whispering memories.",
    editions: [
      { lang: "ES (Original)", title: "Pedro Páramo", isbn: "978-84-376-0418-3" },
      { lang: "EN", title: "Pedro Páramo (trans. Douglas Weatherford)", isbn: "978-0-8021-6093-5" },
    ],
  },
  {
    id: "2666",
    title: "2666",
    author: "Roberto Bolaño",
    shortAuthor: "Roberto Bolaño",
    year: 2004,
    pages: 898,
    rating: 4.91,
    genre: "Monumental novel",
    cover: "/assets/covers/2666.jpg",
    fallback: "/assets/covers/2666.svg",
    synopsis:
      "Five interlocking novels converge around a mysterious northern Mexican desert city and an elusive twentieth-century German writer.",
    editions: [
      { lang: "ES (Original)", title: "2666", isbn: "978-84-339-6867-8" },
      { lang: "EN", title: "2666 (trans. Natasha Wimmer)", isbn: "978-0-312-42921-8" },
    ],
  },
  {
    id: "war-and-peace",
    title: "War and Peace",
    author: "Leo Tolstoy",
    shortAuthor: "Leo Tolstoy",
    year: 1869,
    pages: 1225,
    rating: 4.82,
    genre: "Epic realist novel",
    cover: "/assets/covers/war-and-peace.jpg",
    fallback: "/assets/covers/war-and-peace.svg",
    synopsis:
      "Across Napoleon's invasion of Russia, aristocratic salons and battlefields intertwine in a sweeping meditation on history and free will.",
    editions: [
      { lang: "RU (Original)", title: "Война и мир", isbn: "978-5-389-07435-4" },
      { lang: "EN", title: "War and Peace (Pevear & Volokhonsky)", isbn: "978-1-4000-7998-8" },
    ],
  },
];

export const AUTHORS: Author[] = [
  {
    rank: 1,
    name: "Fyodor Dostoevsky",
    work: "The Brothers Karamazov",
    readers: "61.4k readers",
    photo: "/assets/authors/dostoevsky.jpg",
    wikiTitle: "Fyodor_Dostoevsky",
    initials: "FD",
    tone: "slate",
  },
  {
    rank: 2,
    name: "Freida McFadden",
    work: "The Housemaid",
    readers: "54.2k readers",
    photo: "/assets/authors/mcfadden.jpg",
    wikiTitle: "Freida_McFadden",
    initials: "FM",
    tone: "navy",
  },
  {
    rank: 3,
    name: "Friedrich Nietzsche",
    work: "Thus Spoke Zarathustra",
    readers: "48.9k readers",
    photo: "/assets/authors/nietzsche.jpg",
    wikiTitle: "Friedrich_Nietzsche",
    initials: "FN",
    tone: "sepia",
  },
  {
    rank: 4,
    name: "Leo Tolstoy",
    work: "War and Peace",
    readers: "45.1k readers",
    photo: "/assets/authors/tolstoy.jpg",
    wikiTitle: "Leo_Tolstoy",
    initials: "LT",
    tone: "slate",
  },
  {
    rank: 5,
    name: "William Shakespeare",
    work: "Hamlet",
    readers: "42.3k readers",
    photo: "/assets/authors/shakespeare.jpg",
    wikiTitle: "William_Shakespeare",
    initials: "WS",
    tone: "sepia",
  },
  {
    rank: 6,
    name: "Stanisław Lem",
    work: "Solaris",
    readers: "38.6k readers",
    photo: "/assets/authors/lem.jpg",
    wikiTitle: "Stanisław_Lem",
    initials: "SL",
    tone: "slate",
  },
  {
    rank: 7,
    name: "Olga Tokarczuk",
    work: "Drive Your Plow",
    readers: "36.8k readers",
    photo: "/assets/authors/tokarczuk.jpg",
    wikiTitle: "Olga_Tokarczuk",
    initials: "OT",
    tone: "sepia",
  },
  {
    rank: 8,
    name: "Stendhal",
    work: "The Red and the Black",
    readers: "29.4k readers",
    photo: "/assets/authors/stendhal.jpg",
    wikiTitle: "Stendhal",
    initials: "ST",
    tone: "navy",
  },
  {
    rank: 9,
    name: "Theodore Dreiser",
    work: "An American Tragedy",
    readers: "24.7k readers",
    photo: "/assets/authors/dreiser.jpg",
    wikiTitle: "Theodore_Dreiser",
    initials: "TD",
    tone: "slate",
  },
];

export const PICKS_ORDER: string[] = [
  "brothers-karamazov",
  "dune",
  "blade-runner",
  "the-great-gatsby",
  "the-time-machine",
  "solaris",
  "austerlitz",
  "the-maid",
  "ficciones",
  "invisible-cities",
  "2666",
  "rings-of-saturn",
  "pedro-paramo",
  "war-and-peace",
];

export const INITIAL_READLIST: string[] = [
  "solaris",
  "austerlitz",
  "dune",
  "blade-runner",
  "brothers-karamazov",
  "the-great-gatsby",
  "the-time-machine",
  "the-maid",
  "invisible-cities",
  "2666",
  "rings-of-saturn",
  "ficciones",
  "pedro-paramo",
  "war-and-peace",
];

export const USER_RATINGS: RatingEntry[] = [
  { workId: "brothers-karamazov", date: "Dec 28", score: 5.0 },
  { workId: "dune", date: "Dec 22", score: 4.9 },
  { workId: "the-great-gatsby", date: "Dec 15", score: 4.6 },
  { workId: "blade-runner", date: "Dec 09", score: 4.8 },
  { workId: "solaris", date: "Dec 02", score: 4.8 },
  { workId: "austerlitz", date: "Nov 24", score: 4.9 },
  { workId: "the-time-machine", date: "Nov 14", score: 4.4 },
  { workId: "the-maid", date: "Nov 05", score: 4.1 },
  { workId: "ficciones", date: "Oct 26", score: 5.0 },
  { workId: "invisible-cities", date: "Oct 18", score: 4.8 },
  { workId: "2666", date: "Oct 04", score: 4.7 },
  { workId: "war-and-peace", date: "Sep 14", score: 4.7 },
];

export const TOP_NEWS: NewsItem[] = [
  {
    id: "odyssey-translations",
    category: "Editorial · 2h ago",
    title: "14 Translations of The Odyssey Compared Side by Side",
    excerpt:
      "Verse notes from Wilson, Fagles, and Lattimore now sit together with reader annotations.",
    source: "Pantheon Editorial",
  },
  {
    id: "translated-shortlist",
    category: "Prize watch · Yesterday",
    title: "2026 International Translated Fiction Shortlist Announced",
    excerpt:
      "Explore every shortlisted work, translator notes, and early reader scores ahead of March.",
    source: "Literary Desk",
  },
  {
    id: "duplicate-isbn",
    category: "Archive · Dec 26",
    title: "Why Duplicate ISBN Entries Distort Literary Ratings",
    excerpt:
      "Preserving marginalia and community consensus across decades of international reprints.",
    source: "Pantheon Notes",
  },
];

export function getWorkById(id: string): Work | undefined {
  return WORKS.find((w) => w.id === id);
}
