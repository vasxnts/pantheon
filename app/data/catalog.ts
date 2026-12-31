export interface WorkEdition {
  lang: string;
  title: string;
  isbn: string;
}

export interface UnifiedEditionRow {
  year: number;
  label: string;
}

export interface Work {
  id: string;
  recordNo?: string;
  title: string;
  author: string;
  shortAuthor?: string;
  year: number;
  pages: number;
  rating: number;
  ratingsTotal?: string;
  histogram?: [number, number, number, number, number]; // 5★ down to 1★ percentages
  editionCount?: number;
  editionLedger?: UnifiedEditionRow[];
  genre: string;
  cover: string;
  fallback: string;
  popularRank?: number;
  synopsis: string;
  editions: WorkEdition[];
}

export interface Author {
  rank: number;
  name: string;
  work: string;
  readers: string;
  photo?: string;
  wikiTitle: string;
  initials: string;
}

export interface RatingEntry {
  workId: string;
  date: string;
  score: number;
}

export interface CommunityReview {
  id: string;
  workId: string;
  reviewer: string;
  handle: string;
  score: number;
  edition: string;
  quote: string;
  date: string;
}

export const WORKS: Work[] = [
  {
    id: "brothers-karamazov",
    recordNo: "001",
    title: "The Brothers Karamazov",
    author: "Fyodor Dostoevsky",
    shortAuthor: "F. Dostoevsky",
    year: 1880,
    pages: 796,
    rating: 4.94,
    ratingsTotal: "14,210 ratings",
    histogram: [86, 10, 2, 1, 1],
    editionCount: 42,
    editionLedger: [
      { year: 1880, label: "Russian (The Russian Messenger original)" },
      { year: 1990, label: "English (Pevear & Volokhonsky)" },
      { year: 1994, label: "French (Folio Classique)" },
    ],
    genre: "Philosophical novel",
    cover: "/assets/covers/brothers-karamazov.jpg",
    fallback: "/assets/covers/brothers-karamazov.jpg",
    popularRank: 1,
    synopsis:
      "Three estranged brothers—sensualist Dmitri, rationalist Ivan, and devout Alyosha—are drawn into a fatal family reckoning over faith, free will, and moral guilt.",
    editions: [
      { lang: "Russian (original)", title: "Братья Карамазовы", isbn: "978-5-389-06300-6" },
      { lang: "English", title: "The Brothers Karamazov (Pevear & Volokhonsky)", isbn: "978-0-374-52837-9" },
      { lang: "French", title: "Les Frères Karamazov", isbn: "978-2-07-036095-6" },
    ],
  },
  {
    id: "solaris",
    recordNo: "002",
    title: "Solaris",
    author: "Stanisław Lem",
    shortAuthor: "Stanisław Lem",
    year: 1961,
    pages: 204,
    rating: 4.79,
    ratingsTotal: "8,640 ratings",
    histogram: [74, 18, 5, 2, 1],
    editionCount: 28,
    editionLedger: [
      { year: 1961, label: "Polish (Ministerstwo Obrony original)" },
      { year: 1970, label: "English (Kilmartin & Cox via French)" },
      { year: 2011, label: "English (Bill Johnston direct translation)" },
    ],
    genre: "Philosophical sci-fi",
    cover: "/assets/covers/solaris.jpg",
    fallback: "/assets/covers/solaris.svg",
    popularRank: 2,
    synopsis:
      "Aboard a station orbiting a sentient oceanic planet, psychologists confront physical incarnations of their most guarded memories.",
    editions: [
      { lang: "Polish (original)", title: "Solaris", isbn: "978-83-08-05419-2" },
      { lang: "English (Berkley)", title: "Solaris (trans. Kilmartin & Cox)", isbn: "0-425-04988-4" },
      { lang: "English (direct)", title: "Solaris (trans. Bill Johnston)", isbn: "978-0-571-30633-6" },
    ],
  },
  {
    id: "dune",
    recordNo: "003",
    title: "Dune",
    author: "Frank Herbert",
    shortAuthor: "Frank Herbert",
    year: 1965,
    pages: 658,
    rating: 4.88,
    ratingsTotal: "19,840 ratings",
    histogram: [81, 13, 4, 1, 1],
    editionCount: 36,
    editionLedger: [
      { year: 1965, label: "English (Chilton original)" },
      { year: 1990, label: "Polish (Marek Marszał)" },
      { year: 2015, label: "English (Ace 50th anniversary)" },
    ],
    genre: "Epic science fiction",
    cover: "/assets/covers/dune.jpg",
    fallback: "/assets/covers/dune.jpg",
    popularRank: 3,
    synopsis:
      "Exiled to the desert world Arrakis, young Paul Atreides navigates imperial betrayal, scarce water, and prophetic ecology amid the spice trade.",
    editions: [
      { lang: "English (original)", title: "Dune (Chilton Books, 1965)", isbn: "978-0-441-17271-9" },
      { lang: "English (50th)", title: "Dune (Ace Trade Paperback)", isbn: "978-0-441-01359-3" },
      { lang: "French", title: "Dune (trad. Michel Demuth)", isbn: "978-2-266-32048-1" },
    ],
  },
  {
    id: "austerlitz",
    recordNo: "004",
    title: "Austerlitz",
    author: "W.G. Sebald",
    shortAuthor: "W.G. Sebald",
    year: 2001,
    pages: 315,
    rating: 4.84,
    ratingsTotal: "6,420 ratings",
    histogram: [79, 15, 4, 1, 1],
    editionCount: 19,
    editionLedger: [
      { year: 2001, label: "German (Carl Hanser original)" },
      { year: 2001, label: "English (Anthea Bell)" },
      { year: 2002, label: "French (Patrick Charbonneau)" },
    ],
    genre: "Historical fiction",
    cover: "/assets/covers/austerlitz.jpg",
    fallback: "/assets/covers/austerlitz.svg",
    popularRank: 4,
    synopsis:
      "An architectural historian haunted by railway stations slowly uncovers his erased childhood and the buried memory of postwar Europe.",
    editions: [
      { lang: "German (original)", title: "Austerlitz", isbn: "978-3-596-14864-6" },
      { lang: "English", title: "Austerlitz (trans. Anthea Bell)", isbn: "978-0-140-29799-7" },
    ],
  },
  {
    id: "war-and-peace",
    recordNo: "005",
    title: "War and Peace",
    author: "Leo Tolstoy",
    shortAuthor: "Leo Tolstoy",
    year: 1869,
    pages: 1225,
    rating: 4.82,
    ratingsTotal: "12,910 ratings",
    histogram: [78, 14, 5, 2, 1],
    editionCount: 54,
    genre: "Epic realist novel",
    cover: "/assets/covers/war-and-peace.jpg",
    fallback: "/assets/covers/war-and-peace.jpg",
    synopsis:
      "Across Napoleon's invasion of Russia, aristocratic salons and battlefields intertwine in a sweeping meditation on history and free will.",
    editions: [
      { lang: "Russian (original)", title: "Война и мир", isbn: "978-5-389-07435-4" },
      { lang: "English (Penguin)", title: "War and Peace (Briggs)", isbn: "978-0-140-44793-4" },
      { lang: "English", title: "War and Peace (Pevear & Volokhonsky)", isbn: "978-1-4000-7998-8" },
    ],
  },
  {
    id: "blade-runner",
    recordNo: "006",
    title: "Do Androids Dream of Electric Sheep?",
    author: "Philip K. Dick",
    shortAuthor: "Philip K. Dick",
    year: 1968,
    pages: 210,
    rating: 4.76,
    ratingsTotal: "9,150 ratings",
    histogram: [72, 19, 6, 2, 1],
    editionCount: 24,
    genre: "Science fiction",
    cover: "/assets/covers/blade-runner.jpg",
    fallback: "/assets/covers/blade-runner.jpg",
    synopsis:
      "In a dust-choked post-war San Francisco, bounty hunter Rick Deckard tracks six rogue Nexus-6 androids while questioning the boundary between empathy and simulation.",
    editions: [
      { lang: "English (original)", title: "Do Androids Dream of Electric Sheep?", isbn: "978-0-345-40447-3" },
      { lang: "English (tie-in)", title: "Blade Runner (Ballantine / Del Rey)", isbn: "978-0-345-35047-3" },
    ],
  },
  {
    id: "the-great-gatsby",
    recordNo: "007",
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    shortAuthor: "F. Scott Fitzgerald",
    year: 1925,
    pages: 180,
    rating: 4.68,
    ratingsTotal: "16,400 ratings",
    histogram: [67, 22, 8, 2, 1],
    editionCount: 48,
    genre: "Modernist novel",
    cover: "/assets/covers/the-great-gatsby.jpg",
    fallback: "/assets/covers/the-great-gatsby.jpg",
    synopsis:
      "Across a glittering Long Island summer, Nick Carraway observes Jay Gatsby's obsessive reinvention and the hollow arithmetic of American wealth.",
    editions: [
      { lang: "English (original)", title: "The Great Gatsby (Scribner, 1925)", isbn: "978-0-7432-7356-5" },
      { lang: "English (Oxford)", title: "The Great Gatsby (Oxford World's Classics)", isbn: "978-0-19-953640-5" },
    ],
  },
  {
    id: "the-time-machine",
    recordNo: "008",
    title: "The Time Machine",
    author: "H. G. Wells",
    shortAuthor: "H. G. Wells",
    year: 1895,
    pages: 118,
    rating: 4.54,
    ratingsTotal: "7,280 ratings",
    histogram: [60, 26, 10, 3, 1],
    editionCount: 31,
    genre: "Science fiction novella",
    cover: "/assets/covers/the-time-machine.jpg",
    fallback: "/assets/covers/the-time-machine.jpg",
    synopsis:
      "A Victorian inventor rides his brass engine to the year 802,701, encountering the fractured descendants of humanity and a silent, cooling earth.",
    editions: [
      { lang: "English (original)", title: "The Time Machine (Heinemann, 1895)", isbn: "978-0-14-143997-6" },
      { lang: "English (Norton)", title: "The Time Machine (Norton Critical Edition)", isbn: "978-0-393-92794-8" },
    ],
  },
  {
    id: "the-maid",
    recordNo: "009",
    title: "The Maid",
    author: "Nita Prose",
    shortAuthor: "Nita Prose",
    year: 2022,
    pages: 304,
    rating: 4.18,
    ratingsTotal: "3,410 ratings",
    histogram: [42, 34, 17, 5, 2],
    editionCount: 12,
    genre: "Mystery novel",
    cover: "/assets/covers/the-maid.png",
    fallback: "/assets/covers/the-maid.png",
    synopsis:
      "Molly Gray, a meticulous hotel maid who reads people through the clues they leave behind, becomes the prime suspect after discovering a guest dead in his suite.",
    editions: [
      { lang: "English (US)", title: "The Maid (Ballantine Books)", isbn: "978-0-593-35615-9" },
      { lang: "English (UK)", title: "The Maid (HarperCollins)", isbn: "978-0-00-843576-9" },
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
  },
  {
    rank: 2,
    name: "Cormac McCarthy",
    work: "Blood Meridian",
    readers: "54.2k readers",
    wikiTitle: "Cormac_McCarthy",
    initials: "CM",
  },
  {
    rank: 3,
    name: "Friedrich Nietzsche",
    work: "Thus Spoke Zarathustra",
    readers: "48.9k readers",
    photo: "/assets/authors/nietzsche.jpg",
    wikiTitle: "Friedrich_Nietzsche",
    initials: "FN",
  },
  {
    rank: 4,
    name: "Leo Tolstoy",
    work: "War and Peace",
    readers: "45.1k readers",
    photo: "/assets/authors/tolstoy.jpg",
    wikiTitle: "Leo_Tolstoy",
    initials: "LT",
  },
  {
    rank: 5,
    name: "William Shakespeare",
    work: "Hamlet",
    readers: "42.3k readers",
    photo: "/assets/authors/shakespeare.jpg",
    wikiTitle: "William_Shakespeare",
    initials: "WS",
  },
  {
    rank: 6,
    name: "Stanisław Lem",
    work: "Solaris",
    readers: "38.6k readers",
    photo: "/assets/authors/lem.jpg",
    wikiTitle: "Stanisław_Lem",
    initials: "SL",
  },
  {
    rank: 7,
    name: "Olga Tokarczuk",
    work: "Drive Your Plow",
    readers: "36.8k readers",
    photo: "/assets/authors/tokarczuk.jpg",
    wikiTitle: "Olga_Tokarczuk",
    initials: "OT",
  },
  {
    rank: 8,
    name: "Stendhal",
    work: "The Red and the Black",
    readers: "29.4k readers",
    photo: "/assets/authors/stendhal.jpg",
    wikiTitle: "Stendhal",
    initials: "ST",
  },
  {
    rank: 9,
    name: "Theodore Dreiser",
    work: "An American Tragedy",
    readers: "24.7k readers",
    photo: "/assets/authors/dreiser.jpg",
    wikiTitle: "Theodore_Dreiser",
    initials: "TD",
  },
];

export const PICKS_ORDER: string[] = [
  "brothers-karamazov",
  "dune",
  "war-and-peace",
  "solaris",
  "blade-runner",
  "austerlitz",
  "the-great-gatsby",
  "the-time-machine",
  "the-maid",
];

export const INITIAL_READLIST: string[] = [
  "austerlitz",
  "war-and-peace",
  "solaris",
  "the-great-gatsby",
];

export const USER_RATINGS: RatingEntry[] = [
  { workId: "brothers-karamazov", date: "Dec 28", score: 5.0 },
  { workId: "dune", date: "Dec 22", score: 4.9 },
  { workId: "war-and-peace", date: "Dec 18", score: 4.8 },
  { workId: "austerlitz", date: "Dec 12", score: 4.9 },
  { workId: "solaris", date: "Dec 02", score: 4.8 },
  { workId: "blade-runner", date: "Nov 21", score: 4.7 },
  { workId: "the-great-gatsby", date: "Nov 14", score: 4.6 },
  { workId: "the-time-machine", date: "Nov 05", score: 4.4 },
];

export const COMMUNITY_REVIEWS: CommunityReview[] = [
  {
    id: "rev-karamazov",
    workId: "brothers-karamazov",
    reviewer: "Elena Kovacs",
    handle: "@ekovacs",
    score: 5.0,
    edition: "Pevear & Volokhonsky · English",
    quote:
      "The Grand Inquisitor chapter alone justifies the entire novel. Unifying the Russian and English editions here preserves the debate in one thread.",
    date: "2h ago",
  },
  {
    id: "rev-war-and-peace",
    workId: "war-and-peace",
    reviewer: "Marcus Hale",
    handle: "@mhale",
    score: 4.8,
    edition: "Anthony Briggs · Penguin Classics",
    quote:
      "Less a war chronicle than a symphony of hesitation and coincidence. Comparing Briggs against Maude side by side completely transformed Pierre's arc.",
    date: "Yesterday",
  },
  {
    id: "rev-solaris",
    workId: "solaris",
    reviewer: "Nadia Osei",
    handle: "@nosei",
    score: 4.9,
    edition: "Bill Johnston · direct from Polish",
    quote:
      "Reading Johnston's direct translation after decades of the relay text restores Lem's dry irony and turns the ocean from a riddle into a mirror.",
    date: "Dec 26",
  },
];

export function getWorkById(id: string): Work | undefined {
  return WORKS.find((w) => w.id === id);
}
