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
  ratingsCount?: string;
  editionCount?: number;
  editionChips?: string[];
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
    ratingsCount: "14.2k ratings",
    editionCount: 42,
    editionChips: ["RU 1880 (Orig)", "EN (Pevear)", "PL", "DE", "FR"],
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
    ratingsCount: "8.6k ratings",
    editionCount: 28,
    editionChips: ["PL 1961 (Orig)", "EN (Johnston)", "DE", "FR", "JP"],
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
    ratingsCount: "19.8k ratings",
    editionCount: 36,
    editionChips: ["EN 1965 (Orig)", "EN (Ace 50th)", "FR", "ES", "DE"],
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
    ratingsCount: "6.4k ratings",
    editionCount: 19,
    editionChips: ["DE 2001 (Orig)", "EN (Bell)", "FR", "IT", "PL"],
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
    id: "war-and-peace",
    title: "War and Peace",
    author: "Leo Tolstoy",
    shortAuthor: "Leo Tolstoy",
    year: 1869,
    pages: 1225,
    rating: 4.82,
    genre: "Epic realist novel",
    cover: "/assets/covers/war-and-peace.jpg",
    fallback: "/assets/covers/war-and-peace.jpg",
    synopsis:
      "Across Napoleon's invasion of Russia, aristocratic salons and battlefields intertwine in a sweeping meditation on history and free will.",
    editions: [
      { lang: "RU (Original)", title: "Война и мир", isbn: "978-5-389-07435-4" },
      { lang: "EN (Penguin)", title: "War and Peace (Briggs)", isbn: "978-0-140-44793-4" },
      { lang: "EN", title: "War and Peace (Pevear & Volokhonsky)", isbn: "978-1-4000-7998-8" },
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

// Realistic initial shelf: only a subset of Top Picks are already saved.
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
    initials: "EK",
    score: 5.0,
    edition: "Pevear & Volokhonsky (EN)",
    quote:
      "The Grand Inquisitor chapter alone justifies the entire novel. Unifying the Russian and English editions here finally preserves the debate in one thread.",
    date: "2h ago",
  },
  {
    id: "rev-war-and-peace",
    workId: "war-and-peace",
    reviewer: "Marcus Hale",
    handle: "@mhale",
    initials: "MH",
    score: 4.8,
    edition: "Penguin Classics — Briggs",
    quote:
      "Less a war chronicle than a symphony of hesitation and coincidence. Comparing Briggs against Maude side by side completely transformed Pierre's arc.",
    date: "Yesterday",
  },
  {
    id: "rev-solaris",
    workId: "solaris",
    reviewer: "Nadia Osei",
    handle: "@nosei",
    initials: "NO",
    score: 4.9,
    edition: "Bill Johnston (EN, direct from PL)",
    quote:
      "Reading Johnston's direct translation after decades of the relay text restores Lem's dry irony and turns the ocean from a riddle into a mirror.",
    date: "Dec 26",
  },
];

export function getWorkById(id: string): Work | undefined {
  return WORKS.find((w) => w.id === id);
}
