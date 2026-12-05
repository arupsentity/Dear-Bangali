import type { Reference } from "@/lib/types";

/**
 * Reference library seed. Every entry is a real work or institution. Bibliographic
 * details are marked "unverified" until an editor checks them against the item itself;
 * URLs are given only for well-known institutional homepages. No page-level citations
 * are asserted here — those are added by editors during fact-checking.
 */
export const REFERENCES: Reference[] = [
  { id: "banglapedia", title: "Banglapedia: National Encyclopedia of Bangladesh", publisher: "Asiatic Society of Bangladesh", url: "https://en.banglapedia.org/", sourceType: "encyclopedia", subjects: ["history", "culture", "religion", "places"], verification: "unverified" },
  { id: "asi", title: "Archaeological Survey of India", publisher: "Government of India", url: "https://asi.nic.in/", sourceType: "government", subjects: ["archaeology", "monuments", "temples"], verification: "unverified" },
  { id: "nai-abhilekh", title: "Abhilekh Patal — National Archives of India digital portal", publisher: "National Archives of India", url: "https://www.abhilekh-patal.in/", sourceType: "archive", subjects: ["colonial records", "archives"], verification: "unverified" },
  { id: "asiatic-society-kolkata", title: "The Asiatic Society, Kolkata", publisher: "The Asiatic Society", sourceType: "institution", subjects: ["manuscripts", "history", "indology"], verification: "to_locate", note: "Institutional collections; specific holdings to be cited by editors." },
  { id: "census-india", title: "Census of India (historical district and caste tables)", publisher: "Office of the Registrar General, India", sourceType: "census", subjects: ["demography", "surnames", "districts"], verification: "to_locate" },
  { id: "district-gazetteers", title: "Bengal District Gazetteers", author: "L. S. S. O'Malley and others", publisher: "Bengal Secretariat Book Depot", year: "1906–1920s", sourceType: "gazetteer", subjects: ["districts", "villages", "history"], verification: "unverified" },
  { id: "majumdar-hob-1", title: "The History of Bengal, Vol. I: Hindu Period", author: "R. C. Majumdar (ed.)", publisher: "University of Dacca", year: "1943", sourceType: "book", subjects: ["ancient bengal", "pala", "sena"], verification: "unverified" },
  { id: "sarkar-hob-2", title: "The History of Bengal, Vol. II: Muslim Period, 1200–1757", author: "Jadunath Sarkar (ed.)", publisher: "University of Dacca", year: "1948", sourceType: "book", subjects: ["sultanate", "mughal", "nawabs"], verification: "unverified" },
  { id: "ray-bangalir-itihas", title: "Bangalir Itihas: Adi Parba", author: "Niharranjan Ray", year: "1949", sourceType: "book", subjects: ["ancient bengal", "society", "regions"], verification: "unverified" },
  { id: "eaton-rise-of-islam", title: "The Rise of Islam and the Bengal Frontier, 1204–1760", author: "Richard M. Eaton", publisher: "University of California Press", year: "1993", sourceType: "book", subjects: ["sultanate", "mughal", "islam"], verification: "unverified" },
  { id: "chatterji-odbl", title: "The Origin and Development of the Bengali Language", author: "Suniti Kumar Chatterji", publisher: "Calcutta University Press", year: "1926", sourceType: "book", subjects: ["language", "linguistics", "script"], verification: "unverified" },
  { id: "sen-sahitya", title: "Bangala Sahityer Itihas", author: "Sukumar Sen", sourceType: "book", subjects: ["literature"], verification: "unverified" },
  { id: "inden-marriage-rank", title: "Marriage and Rank in Bengali Culture: A History of Caste and Clan in Middle Period Bengal", author: "Ronald B. Inden", publisher: "University of California Press", year: "1976", sourceType: "book", subjects: ["kulaji", "genealogy", "kulinism"], verification: "unverified" },
  { id: "dimock-hidden-moon", title: "The Place of the Hidden Moon: Erotic Mysticism in the Vaiṣṇava-sahajiyā Cult of Bengal", author: "Edward C. Dimock Jr.", publisher: "University of Chicago Press", year: "1966", sourceType: "book", subjects: ["vaishnavism", "sahajiya", "baul"], verification: "unverified" },
  { id: "mccutchion-temples", title: "Late Mediaeval Temples of Bengal", author: "David J. McCutchion", publisher: "The Asiatic Society", year: "1972", sourceType: "book", subjects: ["temples", "terracotta", "architecture"], verification: "unverified" },
  { id: "kinsley-goddesses", title: "Hindu Goddesses: Visions of the Divine Feminine in the Hindu Religious Tradition", author: "David Kinsley", publisher: "University of California Press", year: "1986", sourceType: "book", subjects: ["durga", "kali", "shaktism"], verification: "unverified" },
  { id: "mcdaniel-offering-flowers", title: "Offering Flowers, Feeding Skulls: Popular Goddess Worship in West Bengal", author: "June McDaniel", publisher: "Oxford University Press", year: "2004", sourceType: "book", subjects: ["shaktism", "folk religion", "kali"], verification: "unverified" },
  { id: "unesco-paharpur", title: "Ruins of the Buddhist Vihara at Paharpur — World Heritage List", publisher: "UNESCO World Heritage Centre", url: "https://whc.unesco.org/en/list/322", sourceType: "institution", subjects: ["buddhism", "pala", "archaeology"], verification: "unverified" },
  { id: "unesco-durga-puja", title: "Durga Puja in Kolkata — Representative List of the Intangible Cultural Heritage of Humanity (2021)", publisher: "UNESCO", sourceType: "institution", subjects: ["durga puja", "festivals"], verification: "unverified" },
  { id: "unesco-bagerhat", title: "Historic Mosque City of Bagerhat — World Heritage List", publisher: "UNESCO World Heritage Centre", url: "https://whc.unesco.org/en/list/321", sourceType: "institution", subjects: ["sultanate", "architecture", "mosques"], verification: "unverified" },
  { id: "tagore-nobel", title: "The Nobel Prize in Literature 1913 — Rabindranath Tagore", publisher: "Nobel Prize Outreach", url: "https://www.nobelprize.org/prizes/literature/1913/summary/", sourceType: "institution", subjects: ["tagore", "literature"], verification: "unverified" },
];

export const refById = (id: string) => REFERENCES.find(r => r.id === id);
