export interface WorkEdition {
  lang: string;
  title: string;
  isbn: string;
}

export interface UnifiedEditionRow {
  year: number;
  lang: string;
  label: string;
  format: string;
}

export type WorkCategory = "fiction" | "sci-fi" | "philosophy";

export interface SpineSpec {
  color: string;
  ink: string;
  band: string;
  widthPx: number;
  heightPx: number;
  shortTitle?: string;
}

export interface Work {
  id: string;
  title: string;
  author: string;
  shortAuthor: string;
  year: number;
  pages: number;
  rating: number;
  ratingsTotal: string;
  editionCount: number;
  category: WorkCategory;
  genre: string;
  cover: string;
  fallback: string;
  synopsis: string;
  spine: SpineSpec;
  editionLedger: UnifiedEditionRow[];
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
    id: "war-and-peace",
    title: "War and Peace",
    author: "Leo Tolstoy",
    shortAuthor: "Tolstoy",
    year: 1869,
    pages: 1225,
    rating: 4.82,
    ratingsTotal: "12,910 ratings",
    editionCount: 54,
    category: "fiction",
    genre: "Epic realist novel",
    cover: "/assets/covers/war-and-peace.jpg",
    fallback: "/assets/covers/war-and-peace.jpg",
    synopsis:
      "Across Napoleon's invasion of Russia, aristocratic salons and battlefields intertwine in a sweeping meditation on history, memory, and free will.",
    spine: {
      color: "#1E324A",
      ink: "#ECE6DA",
      band: "rgba(236,230,218,0.28)",
      widthPx: 68,
      heightPx: 356,
    },
    editionLedger: [
      { year: 1869, lang: "Russian", label: "Original serialized text", format: "Hardcover" },
      { year: 2005, lang: "English", label: "Anthony Briggs · Penguin Classics", format: "Trade" },
      { year: 2007, lang: "English", label: "Pevear & Volokhonsky", format: "Paperback" },
    ],
    editions: [
      { lang: "Russian · 1869", title: "Война и мир", isbn: "978-5-389-07435-4" },
      { lang: "English · Briggs", title: "War and Peace (Penguin Classics)", isbn: "978-0-140-44793-4" },
      { lang: "English · Pevear", title: "War and Peace (Knopf)", isbn: "978-1-4000-7998-8" },
    ],
  },
  {
    id: "brothers-karamazov",
    title: "The Brothers Karamazov",
    author: "Fyodor Dostoevsky",
    shortAuthor: "Dostoevsky",
    year: 1880,
    pages: 796,
    rating: 4.94,
    ratingsTotal: "14,210 ratings",
    editionCount: 42,
    category: "philosophy",
    genre: "Philosophical novel",
    cover: "/assets/covers/brothers-karamazov.jpg",
    fallback: "/assets/covers/brothers-karamazov.jpg",
    synopsis:
      "Three estranged brothers—sensualist Dmitri, rationalist Ivan, and devout Alyosha—are drawn into a fatal family reckoning over faith, free will, and moral guilt.",
    spine: {
      color: "#6E2424",
      ink: "#F2EAE0",
      band: "rgba(242,234,224,0.26)",
      widthPx: 58,
      heightPx: 348,
      shortTitle: "The Brothers Karamazov",
    },
    editionLedger: [
      { year: 1880, lang: "Russian", label: "The Russian Messenger original", format: "Serial" },
      { year: 1990, lang: "English", label: "Pevear & Volokhonsky", format: "Hardcover" },
      { year: 1994, lang: "French", label: "Folio Classique", format: "Pocket" },
    ],
    editions: [
      { lang: "Russian · 1880", title: "Братья Карамазовы", isbn: "978-5-389-06300-6" },
      { lang: "English · Pevear", title: "The Brothers Karamazov", isbn: "978-0-374-52837-9" },
      { lang: "French · 1994", title: "Les Frères Karamazov", isbn: "978-2-07-036095-6" },
    ],
  },
  {
    id: "crime-and-punishment",
    title: "Crime and Punishment",
    author: "Fyodor Dostoevsky",
    shortAuthor: "Dostoevsky",
    year: 1866,
    pages: 671,
    rating: 4.86,
    ratingsTotal: "17,480 ratings",
    editionCount: 46,
    category: "philosophy",
    genre: "Psychological novel",
    cover: "/assets/covers/crime-and-punishment.svg",
    fallback: "/assets/covers/crime-and-punishment.svg",
    synopsis:
      "Through the fevered alleys of St. Petersburg, former student Raskolnikov commits a calculated crime and discovers conscience is a far harsher prison than exile.",
    spine: {
      color: "#4E2028",
      ink: "#F0E2D8",
      band: "rgba(240,226,216,0.24)",
      widthPx: 54,
      heightPx: 342,
    },
    editionLedger: [
      { year: 1866, lang: "Russian", label: "The Russian Messenger original", format: "Serial" },
      { year: 1992, lang: "English", label: "Pevear & Volokhonsky", format: "Trade" },
      { year: 2014, lang: "English", label: "Oliver Ready · Penguin", format: "Hardcover" },
    ],
    editions: [
      { lang: "Russian · 1866", title: "Преступление и наказание", isbn: "978-5-389-06301-3" },
      { lang: "English · Pevear", title: "Crime and Punishment", isbn: "978-0-679-73450-5" },
      { lang: "English · Ready", title: "Crime and Punishment (Penguin)", isbn: "978-0-143-10763-7" },
    ],
  },
  {
    id: "dune",
    title: "Dune",
    author: "Frank Herbert",
    shortAuthor: "Herbert",
    year: 1965,
    pages: 658,
    rating: 4.88,
    ratingsTotal: "19,840 ratings",
    editionCount: 36,
    category: "sci-fi",
    genre: "Epic science fiction",
    cover: "/assets/covers/dune.jpg",
    fallback: "/assets/covers/dune.jpg",
    synopsis:
      "Exiled to the desert world Arrakis, young Paul Atreides navigates imperial betrayal, scarce water, and prophetic ecology amid the spice trade.",
    spine: {
      color: "#8C5A2B",
      ink: "#F7F0E4",
      band: "rgba(247,240,228,0.26)",
      widthPx: 53,
      heightPx: 336,
    },
    editionLedger: [
      { year: 1965, lang: "English", label: "Chilton original", format: "Hardcover" },
      { year: 1990, lang: "Polish", label: "Marek Marszał", format: "Trade" },
      { year: 2015, lang: "English", label: "Ace 50th anniversary", format: "Paperback" },
    ],
    editions: [
      { lang: "English · 1965", title: "Dune (Chilton Books)", isbn: "978-0-441-17271-9" },
      { lang: "English · Ace", title: "Dune (Ace Trade Paperback)", isbn: "978-0-441-01359-3" },
      { lang: "French · 1970", title: "Dune (trad. Michel Demuth)", isbn: "978-2-266-32048-1" },
    ],
  },
  {
    id: "the-master-and-margarita",
    title: "The Master and Margarita",
    author: "Mikhail Bulgakov",
    shortAuthor: "Bulgakov",
    year: 1967,
    pages: 384,
    rating: 4.85,
    ratingsTotal: "11,320 ratings",
    editionCount: 34,
    category: "fiction",
    genre: "Satirical novel",
    cover: "/assets/covers/master-and-margarita.svg",
    fallback: "/assets/covers/master-and-margarita.svg",
    synopsis:
      "The devil arrives in Stalinist Moscow with a theatrical retinue while a censored novelist and the woman who loves him fight to recover a burnt manuscript.",
    spine: {
      color: "#213B34",
      ink: "#EAF0E4",
      band: "rgba(234,240,228,0.24)",
      widthPx: 44,
      heightPx: 326,
      shortTitle: "Master & Margarita",
    },
    editionLedger: [
      { year: 1967, lang: "Russian", label: "Moskva censored serial", format: "Journal" },
      { year: 1995, lang: "English", label: "Burgin & O'Connor", format: "Trade" },
      { year: 1997, lang: "English", label: "Pevear & Volokhonsky", format: "Paperback" },
    ],
    editions: [
      { lang: "Russian · 1967", title: "Мастер и Маргарита", isbn: "978-5-389-07436-1" },
      { lang: "English · Pevear", title: "The Master and Margarita", isbn: "978-0-141-18014-4" },
    ],
  },
  {
    id: "blood-meridian",
    title: "Blood Meridian",
    author: "Cormac McCarthy",
    shortAuthor: "McCarthy",
    year: 1985,
    pages: 337,
    rating: 4.77,
    ratingsTotal: "10,640 ratings",
    editionCount: 22,
    category: "fiction",
    genre: "Anti-western novel",
    cover: "/assets/covers/blood-meridian.svg",
    fallback: "/assets/covers/blood-meridian.svg",
    synopsis:
      "Across the brutal borderlands of 1850s Mexico, a runaway teenager rides with the Glanton gang beneath the cold gaze of the enigmatic Judge Holden.",
    spine: {
      color: "#6B3420",
      ink: "#F4E6D8",
      band: "rgba(244,230,216,0.24)",
      widthPx: 42,
      heightPx: 322,
    },
    editionLedger: [
      { year: 1985, lang: "English", label: "Random House first edition", format: "Hardcover" },
      { year: 1992, lang: "English", label: "Vintage International", format: "Paperback" },
      { year: 2010, lang: "English", label: "Modern Library edition", format: "Hardcover" },
    ],
    editions: [
      { lang: "English · 1985", title: "Blood Meridian (Random House)", isbn: "978-0-394-54482-3" },
      { lang: "English · Vintage", title: "Blood Meridian (Vintage)", isbn: "978-0-679-72875-7" },
    ],
  },
  {
    id: "austerlitz",
    title: "Austerlitz",
    author: "W.G. Sebald",
    shortAuthor: "Sebald",
    year: 2001,
    pages: 315,
    rating: 4.84,
    ratingsTotal: "6,420 ratings",
    editionCount: 19,
    category: "philosophy",
    genre: "Historical fiction",
    cover: "/assets/covers/austerlitz.jpg",
    fallback: "/assets/covers/austerlitz.svg",
    synopsis:
      "An architectural historian haunted by railway stations slowly uncovers his erased childhood and the buried memory of postwar Europe.",
    spine: {
      color: "#D8D0C0",
      ink: "#1A1916",
      band: "rgba(26,25,22,0.22)",
      widthPx: 40,
      heightPx: 318,
    },
    editionLedger: [
      { year: 2001, lang: "German", label: "Carl Hanser original", format: "Hardcover" },
      { year: 2001, lang: "English", label: "Anthea Bell translation", format: "Hardcover" },
      { year: 2002, lang: "French", label: "Patrick Charbonneau", format: "Trade" },
    ],
    editions: [
      { lang: "German · 2001", title: "Austerlitz", isbn: "978-3-596-14864-6" },
      { lang: "English · Bell", title: "Austerlitz (Modern Library)", isbn: "978-0-140-29799-7" },
    ],
  },
  {
    id: "the-maid",
    title: "The Maid",
    author: "Nita Prose",
    shortAuthor: "Prose",
    year: 2022,
    pages: 304,
    rating: 4.18,
    ratingsTotal: "3,410 ratings",
    editionCount: 12,
    category: "fiction",
    genre: "Mystery novel",
    cover: "/assets/covers/the-maid.png",
    fallback: "/assets/covers/the-maid.png",
    synopsis:
      "Molly Gray, a meticulous hotel maid who reads people through the clues they leave behind, becomes the prime suspect after discovering a guest dead in his suite.",
    spine: {
      color: "#1F444C",
      ink: "#E8F0F0",
      band: "rgba(232,240,240,0.24)",
      widthPx: 39,
      heightPx: 314,
    },
    editionLedger: [
      { year: 2022, lang: "English", label: "Ballantine Books (US)", format: "Hardcover" },
      { year: 2022, lang: "English", label: "HarperCollins (UK)", format: "Trade" },
    ],
    editions: [
      { lang: "English · US", title: "The Maid (Ballantine)", isbn: "978-0-593-35615-9" },
      { lang: "English · UK", title: "The Maid (HarperCollins)", isbn: "978-0-00-843576-9" },
    ],
  },
  {
    id: "blade-runner",
    title: "Do Androids Dream of Electric Sheep?",
    author: "Philip K. Dick",
    shortAuthor: "Dick",
    year: 1968,
    pages: 210,
    rating: 4.76,
    ratingsTotal: "9,150 ratings",
    editionCount: 24,
    category: "sci-fi",
    genre: "Science fiction",
    cover: "/assets/covers/blade-runner.jpg",
    fallback: "/assets/covers/blade-runner.jpg",
    synopsis:
      "In a dust-choked post-war San Francisco, bounty hunter Rick Deckard tracks six rogue Nexus-6 androids while questioning the boundary between empathy and simulation.",
    spine: {
      color: "#2B303A",
      ink: "#E8EAEE",
      band: "rgba(232,234,238,0.22)",
      widthPx: 36,
      heightPx: 312,
      shortTitle: "Electric Sheep?",
    },
    editionLedger: [
      { year: 1968, lang: "English", label: "Doubleday first edition", format: "Hardcover" },
      { year: 1982, lang: "English", label: "Del Rey film tie-in", format: "Pocket" },
      { year: 1996, lang: "English", label: "Ballantine Del Rey", format: "Trade" },
    ],
    editions: [
      { lang: "English · 1968", title: "Do Androids Dream of Electric Sheep?", isbn: "978-0-345-40447-3" },
      { lang: "English · 1982", title: "Blade Runner (Del Rey)", isbn: "978-0-345-35047-3" },
    ],
  },
  {
    id: "solaris",
    title: "Solaris",
    author: "Stanisław Lem",
    shortAuthor: "Lem",
    year: 1961,
    pages: 204,
    rating: 4.79,
    ratingsTotal: "8,640 ratings",
    editionCount: 28,
    category: "sci-fi",
    genre: "Philosophical sci-fi",
    cover: "/assets/covers/solaris.jpg",
    fallback: "/assets/covers/solaris.svg",
    synopsis:
      "Aboard a station orbiting a sentient oceanic planet, psychologists confront physical incarnations of their most guarded memories.",
    spine: {
      color: "#1F4035",
      ink: "#E6EFEA",
      band: "rgba(230,239,234,0.25)",
      widthPx: 36,
      heightPx: 308,
    },
    editionLedger: [
      { year: 1961, lang: "Polish", label: "Ministerstwo Obrony original", format: "Hardcover" },
      { year: 1970, lang: "English", label: "Kilmartin & Cox via French", format: "Trade" },
      { year: 2011, lang: "English", label: "Bill Johnston direct translation", format: "Audio / Ebook" },
    ],
    editions: [
      { lang: "Polish · 1961", title: "Solaris", isbn: "978-83-08-05419-2" },
      { lang: "English · 1970", title: "Solaris (Kilmartin & Cox)", isbn: "0-425-04988-4" },
      { lang: "English · Direct", title: "Solaris (Bill Johnston)", isbn: "978-0-571-30633-6" },
    ],
  },
  {
    id: "the-great-gatsby",
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    shortAuthor: "Fitzgerald",
    year: 1925,
    pages: 180,
    rating: 4.68,
    ratingsTotal: "16,400 ratings",
    editionCount: 48,
    category: "fiction",
    genre: "Modernist novel",
    cover: "/assets/covers/the-great-gatsby.jpg",
    fallback: "/assets/covers/the-great-gatsby.jpg",
    synopsis:
      "Across a glittering Long Island summer, Nick Carraway observes Jay Gatsby's obsessive reinvention and the hollow arithmetic of American wealth.",
    spine: {
      color: "#4A2540",
      ink: "#F2E6EE",
      band: "rgba(242,230,238,0.24)",
      widthPx: 34,
      heightPx: 302,
      shortTitle: "Great Gatsby",
    },
    editionLedger: [
      { year: 1925, lang: "English", label: "Scribner first printing", format: "Hardcover" },
      { year: 1998, lang: "English", label: "Oxford World's Classics", format: "Paperback" },
    ],
    editions: [
      { lang: "English · 1925", title: "The Great Gatsby (Scribner)", isbn: "978-0-7432-7356-5" },
      { lang: "English · Oxford", title: "The Great Gatsby (Oxford)", isbn: "978-0-19-953640-5" },
    ],
  },
  {
    id: "the-time-machine",
    title: "The Time Machine",
    author: "H. G. Wells",
    shortAuthor: "Wells",
    year: 1895,
    pages: 118,
    rating: 4.54,
    ratingsTotal: "7,280 ratings",
    editionCount: 31,
    category: "sci-fi",
    genre: "Science fiction novella",
    cover: "/assets/covers/the-time-machine.jpg",
    fallback: "/assets/covers/the-time-machine.jpg",
    synopsis:
      "A Victorian inventor rides his brass engine to the year 802,701, encountering the fractured descendants of humanity and a silent, cooling earth.",
    spine: {
      color: "#3D2B22",
      ink: "#EDE3DA",
      band: "rgba(237,227,218,0.24)",
      widthPx: 32,
      heightPx: 296,
      shortTitle: "Time Machine",
    },
    editionLedger: [
      { year: 1895, lang: "English", label: "Heinemann first edition", format: "Hardcover" },
      { year: 2009, lang: "English", label: "Norton Critical Edition", format: "Paperback" },
    ],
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
    readers: "61.4k",
    photo: "/assets/authors/dostoevsky.jpg",
    wikiTitle: "Fyodor_Dostoevsky",
    initials: "FD",
  },
  {
    rank: 2,
    name: "Cormac McCarthy",
    work: "Blood Meridian",
    readers: "54.2k",
    wikiTitle: "Cormac_McCarthy",
    initials: "CM",
  },
  {
    rank: 3,
    name: "Friedrich Nietzsche",
    work: "Thus Spoke Zarathustra",
    readers: "48.9k",
    photo: "/assets/authors/nietzsche.jpg",
    wikiTitle: "Friedrich_Nietzsche",
    initials: "FN",
  },
  {
    rank: 4,
    name: "Leo Tolstoy",
    work: "War and Peace",
    readers: "45.1k",
    photo: "/assets/authors/tolstoy.jpg",
    wikiTitle: "Leo_Tolstoy",
    initials: "LT",
  },
  {
    rank: 5,
    name: "William Shakespeare",
    work: "Hamlet",
    readers: "42.3k",
    photo: "/assets/authors/shakespeare.jpg",
    wikiTitle: "William_Shakespeare",
    initials: "WS",
  },
  {
    rank: 6,
    name: "Stanisław Lem",
    work: "Solaris",
    readers: "38.6k",
    photo: "/assets/authors/lem.jpg",
    wikiTitle: "Stanisław_Lem",
    initials: "SL",
  },
];

export const INITIAL_READLIST: string[] = [
  "dune",
  "austerlitz",
  "blood-meridian",
  "solaris",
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
      "The Grand Inquisitor chapter alone justifies the entire novel. Unifying the Russian and English editions preserves the debate in one thread.",
    date: "2h ago",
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
    date: "Yesterday",
  },
  {
    id: "rev-war-and-peace",
    workId: "war-and-peace",
    reviewer: "Marcus Hale",
    handle: "@mhale",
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
