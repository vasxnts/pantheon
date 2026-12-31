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
  ratingsTotal: string;
  editionCount: number;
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
  initials: string;
  score: number;
  edition: string;
  quote: string;
  date: string;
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
    ratingsTotal: "14.2k ratings",
    editionCount: 42,
    genre: "Philosophical novel",
    cover: "/assets/covers/brothers-karamazov.jpg",
    fallback: "/assets/covers/brothers-karamazov.jpg",
    backdrop: "/assets/backdrops/brothers-karamazov.jpg",
    popularRank: 1,
    synopsis:
      "Three estranged brothers—sensualist Dmitri, rationalist Ivan, and devout Alyosha—are drawn into a fatal family reckoning over faith, free will, and moral guilt.",
    editions: [
      { lang: "Russian · 1880", title: "Братья Карамазовы", isbn: "978-5-389-06300-6" },
      { lang: "English · Pevear", title: "The Brothers Karamazov", isbn: "978-0-374-52837-9" },
      { lang: "French · 1994", title: "Les Frères Karamazov", isbn: "978-2-07-036095-6" },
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
    ratingsTotal: "8.6k ratings",
    editionCount: 28,
    genre: "Philosophical sci-fi",
    cover: "/assets/covers/solaris.jpg",
    fallback: "/assets/covers/solaris.svg",
    backdrop: "/assets/backdrops/solaris.jpg",
    popularRank: 2,
    synopsis:
      "Aboard a station orbiting a sentient oceanic planet, psychologists confront physical incarnations of their most guarded memories.",
    editions: [
      { lang: "Polish · 1961", title: "Solaris", isbn: "978-83-08-05419-2" },
      { lang: "English · 1970", title: "Solaris (Kilmartin & Cox)", isbn: "0-425-04988-4" },
      { lang: "English · Direct", title: "Solaris (Bill Johnston)", isbn: "978-0-571-30633-6" },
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
    ratingsTotal: "19.8k ratings",
    editionCount: 36,
    genre: "Epic science fiction",
    cover: "/assets/covers/dune.jpg",
    fallback: "/assets/covers/dune.jpg",
    backdrop: "/assets/backdrops/dune.jpg",
    popularRank: 3,
    synopsis:
      "Exiled to the desert world Arrakis, young Paul Atreides navigates imperial betrayal, scarce water, and prophetic ecology amid the spice trade.",
    editions: [
      { lang: "English · 1965", title: "Dune (Chilton Books)", isbn: "978-0-441-17271-9" },
      { lang: "English · Ace", title: "Dune (Ace Trade Paperback)", isbn: "978-0-441-01359-3" },
      { lang: "French · 1970", title: "Dune (trad. Michel Demuth)", isbn: "978-2-266-32048-1" },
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
    ratingsTotal: "6.4k ratings",
    editionCount: 19,
    genre: "Historical fiction",
    cover: "/assets/covers/austerlitz.jpg",
    fallback: "/assets/covers/austerlitz.svg",
    backdrop: "/assets/backdrops/austerlitz.jpg",
    popularRank: 4,
    synopsis:
      "An architectural historian haunted by railway stations slowly uncovers his erased childhood and the buried memory of postwar Europe.",
    editions: [
      { lang: "German · 2001", title: "Austerlitz", isbn: "978-3-596-14864-6" },
      { lang: "English · Bell", title: "Austerlitz (Modern Library)", isbn: "978-0-140-29799-7" },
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
    ratingsTotal: "12.9k ratings",
    editionCount: 54,
    genre: "Epic realist novel",
    cover: "/assets/covers/war-and-peace.jpg",
    fallback: "/assets/covers/war-and-peace.jpg",
    synopsis:
      "Across Napoleon's invasion of Russia, aristocratic salons and battlefields intertwine in a sweeping meditation on history and free will.",
    editions: [
      { lang: "Russian · 1869", title: "Война и мир", isbn: "978-5-389-07435-4" },
      { lang: "English · Briggs", title: "War and Peace (Penguin Classics)", isbn: "978-0-140-44793-4" },
      { lang: "English · Pevear", title: "War and Peace (Knopf)", isbn: "978-1-4000-7998-8" },
    ],
  },
  {
    id: "crime-and-punishment",
    title: "Crime and Punishment",
    author: "Fyodor Dostoevsky",
    shortAuthor: "F. Dostoevsky",
    year: 1866,
    pages: 671,
    rating: 4.86,
    ratingsTotal: "17.5k ratings",
    editionCount: 46,
    genre: "Psychological novel",
    cover: "/assets/covers/crime-and-punishment.svg",
    fallback: "/assets/covers/crime-and-punishment.svg",
    synopsis:
      "Through the fevered alleys of St. Petersburg, former student Raskolnikov commits a calculated crime and discovers conscience is a far harsher prison than exile.",
    editions: [
      { lang: "Russian · 1866", title: "Преступление и наказание", isbn: "978-5-389-06301-3" },
      { lang: "English · Pevear", title: "Crime and Punishment", isbn: "978-0-679-73450-5" },
      { lang: "English · Ready", title: "Crime and Punishment (Penguin)", isbn: "978-0-143-10763-7" },
    ],
  },
  {
    id: "the-master-and-margarita",
    title: "The Master and Margarita",
    author: "Mikhail Bulgakov",
    shortAuthor: "M. Bulgakov",
    year: 1967,
    pages: 384,
    rating: 4.85,
    ratingsTotal: "11.3k ratings",
    editionCount: 34,
    genre: "Satirical novel",
    cover: "/assets/covers/master-and-margarita.svg",
    fallback: "/assets/covers/master-and-margarita.svg",
    synopsis:
      "The devil arrives in Stalinist Moscow with a theatrical retinue while a censored novelist and the woman who loves him fight to recover a burnt manuscript.",
    editions: [
      { lang: "Russian · 1967", title: "Мастер и Маргарита", isbn: "978-5-389-07436-1" },
      { lang: "English · Pevear", title: "The Master and Margarita", isbn: "978-0-141-18014-4" },
    ],
  },
  {
    id: "blood-meridian",
    title: "Blood Meridian",
    author: "Cormac McCarthy",
    shortAuthor: "C. McCarthy",
    year: 1985,
    pages: 337,
    rating: 4.77,
    ratingsTotal: "10.6k ratings",
    editionCount: 22,
    genre: "Anti-western novel",
    cover: "/assets/covers/blood-meridian.svg",
    fallback: "/assets/covers/blood-meridian.svg",
    synopsis:
      "Across the brutal borderlands of 1850s Mexico, a runaway teenager rides with the Glanton gang beneath the cold gaze of the enigmatic Judge Holden.",
    editions: [
      { lang: "English · 1985", title: "Blood Meridian (Random House)", isbn: "978-0-394-54482-3" },
      { lang: "English · Vintage", title: "Blood Meridian (Vintage)", isbn: "978-0-679-72875-7" },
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
    ratingsTotal: "9.2k ratings",
    editionCount: 24,
    genre: "Science fiction",
    cover: "/assets/covers/blade-runner.jpg",
    fallback: "/assets/covers/blade-runner.jpg",
    synopsis:
      "In a dust-choked post-war San Francisco, bounty hunter Rick Deckard tracks six rogue Nexus-6 androids while questioning the boundary between empathy and simulation.",
    editions: [
      { lang: "English · 1968", title: "Do Androids Dream of Electric Sheep?", isbn: "978-0-345-40447-3" },
      { lang: "English · 1982", title: "Blade Runner (Del Rey)", isbn: "978-0-345-35047-3" },
    ],
  },
  {
    id: "the-great-gatsby",
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    shortAuthor: "F. S. Fitzgerald",
    year: 1925,
    pages: 180,
    rating: 4.68,
    ratingsTotal: "16.4k ratings",
    editionCount: 48,
    genre: "Modernist novel",
    cover: "/assets/covers/the-great-gatsby.jpg",
    fallback: "/assets/covers/the-great-gatsby.jpg",
    synopsis:
      "Across a glittering Long Island summer, Nick Carraway observes Jay Gatsby's obsessive reinvention and the hollow arithmetic of American wealth.",
    editions: [
      { lang: "English · 1925", title: "The Great Gatsby (Scribner)", isbn: "978-0-7432-7356-5" },
      { lang: "English · Oxford", title: "The Great Gatsby (Oxford)", isbn: "978-0-19-953640-5" },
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
    ratingsTotal: "7.3k ratings",
    editionCount: 31,
    genre: "Science fiction novella",
    cover: "/assets/covers/the-time-machine.jpg",
    fallback: "/assets/covers/the-time-machine.jpg",
    synopsis:
      "A Victorian inventor rides his brass engine to the year 802,701, encountering the fractured descendants of humanity and a silent, cooling earth.",
    editions: [
      { lang: "English · 1895", title: "The Time Machine (Heinemann)", isbn: "978-0-14-143997-6" },
      { lang: "English · Norton", title: "The Time Machine (Norton)", isbn: "978-0-393-92794-8" },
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
  "crime-and-punishment",
  "the-master-and-margarita",
  "blood-meridian",
  "war-and-peace",
  "solaris",
  "austerlitz",
  "blade-runner",
  "the-great-gatsby",
  "the-time-machine",
];

export const INITIAL_READLIST: string[] = [
  "austerlitz",
  "blood-meridian",
  "solaris",
  "war-and-peace",
];

export const USER_RATINGS: RatingEntry[] = [
  { workId: "brothers-karamazov", date: "Dec 28", score: 5.0 },
  { workId: "dune", date: "Dec 22", score: 4.9 },
  { workId: "crime-and-punishment", date: "Dec 19", score: 4.8 },
  { workId: "war-and-peace", date: "Dec 14", score: 4.8 },
  { workId: "austerlitz", date: "Dec 10", score: 4.9 },
  { workId: "solaris", date: "Dec 02", score: 4.8 },
  { workId: "blade-runner", date: "Nov 21", score: 4.7 },
  { workId: "the-great-gatsby", date: "Nov 14", score: 4.6 },
];

export const COMMUNITY_REVIEWS: CommunityReview[] = [
  {
    id: "rev-karamazov",
    workId: "brothers-karamazov",
    reviewer: "Elena Kovacs",
    handle: "@ekovacs",
    initials: "EK",
    score: 5.0,
    edition: "Pevear & Volokhonsky · English",
    quote:
      "The Grand Inquisitor chapter alone justifies the entire novel. Unifying the Russian and English editions preserves the debate in one thread.",
    date: "2h ago",
  },
  {
    id: "rev-solaris",
    workId: "solaris",
    reviewer: "Nadia Osei",
    handle: "@nosei",
    initials: "NO",
    score: 4.9,
    edition: "Bill Johnston · direct from Polish",
    quote:
      "Reading Johnston's direct translation after decades of the relay text restores Lem's dry irony and turns the ocean from a riddle into a mirror.",
    date: "Yesterday",
  },
  {
    id: "rev-war-and-peace",
    workId: "war-and-peace",
    reviewer: "Marcus Hale",
    handle: "@mhale",
    initials: "MH",
    score: 4.8,
    edition: "Anthony Briggs · Penguin Classics",
    quote:
      "Less a war chronicle than a symphony of hesitation and coincidence. Comparing Briggs against Maude completely transformed Pierre's arc.",
    date: "Dec 26",
  },
];

export function getWorkById(id: string): Work | undefined {
  return WORKS.find((w) => w.id === id);
}
