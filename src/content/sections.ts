import type { Section, SectionKey } from "@/lib/types";

export const SECTIONS: Section[] = [
  { key: "roots", path: "/discover-your-roots/", title: "Discover Your Roots", titleBn: "শিকড়ের সন্ধান", nav: "Discover Your Roots", group: "roots",
    intro: "Build a research profile for your family — surname, spelling, ancestral district and village — that separates documented evidence from family tradition and open questions." },
  { key: "surnames", path: "/surnames/", title: "Bengali Surnames", titleBn: "বাঙালি পদবি", nav: "Surnames", group: "roots",
    intro: "A growing directory of Bengali surnames with Bengali spellings, Roman variants and a transparent research status for every entry." },
  { key: "names", path: "/names/", title: "Bengali Names", titleBn: "বাংলা নাম", nav: "Names", group: "roots",
    intro: "Bengali first names with Bengali and Roman spellings, meanings, languages of origin and cultural associations." },
  { key: "gotra", path: "/gotra/", title: "Gotra and Lineage", titleBn: "গোত্র ও বংশধারা", nav: "Gotra & Lineage", group: "roots", kinds: ["concept"],
    intro: "What gotra, pravara, kula and kulapanjika mean — and why a gotra can never be inferred from a surname." },
  { key: "family-traditions", path: "/family-traditions/", title: "Bengali Family Traditions", titleBn: "পারিবারিক ঐতিহ্য", nav: "Family Traditions", group: "roots", kinds: ["family"],
    intro: "Rites of passage, household observances and the customs that pass between generations of Bengali families." },
  { key: "family", path: "/family-archives/", title: "Family Archives", titleBn: "পারিবারিক সংগ্রহশালা", nav: "Family Archives", group: "roots",
    intro: "A private, consent-first space to record your family tree, photographs, documents and oral histories." },

  { key: "history", path: "/history/", title: "History of Bengal", titleBn: "বাংলার ইতিহাস", nav: "History of Bengal", group: "history", kinds: ["history"],
    intro: "From the ancient janapadas to the twentieth century — the political, social and cultural history of Bengal." },
  { key: "ancient", path: "/ancient-bengal/", title: "Ancient Bengal", titleBn: "প্রাচীন বাংলা", nav: "Ancient Bengal", group: "history", kinds: ["region"],
    intro: "Vanga, Gauda, Pundravardhana, Rarh, Samatata and Harikela — the historical regions that preceded a unified Bengal." },
  { key: "dynasties", path: "/dynasties/", title: "Kingdoms and Dynasties", titleBn: "রাজ্য ও রাজবংশ", nav: "Kingdoms & Dynasties", group: "history", kinds: ["dynasty"],
    intro: "Shashanka, the Palas, the Senas, the Devas, the Sultanate and the Nawabs — the powers that ruled Bengal." },
  { key: "personalities", path: "/personalities/", title: "Historical Personalities", titleBn: "ঐতিহাসিক ব্যক্তিত্ব", nav: "Personalities", group: "history", kinds: ["personality"],
    intro: "Biographies of the poets, reformers, scientists, saints and leaders who shaped Bengal." },
  { key: "map", path: "/map/", title: "Historical Map of Bengal", titleBn: "ঐতিহাসিক মানচিত্র", nav: "Historical Map", group: "history",
    intro: "Temples, archaeological sites, cultural centres and birthplaces plotted on the map, filterable by period and tradition." },

  { key: "religion", path: "/religion/", title: "Religion and Spirituality", titleBn: "ধর্ম ও আধ্যাত্মিকতা", nav: "Religion & Spirituality", group: "faith", kinds: ["religion"],
    intro: "Shakta, Shaiva and Vaishnava traditions, Bengali Islam, Buddhism, Christianity and folk religion — documented with neutrality and respect." },
  { key: "deities", path: "/gods-and-goddesses/", title: "Gods and Goddesses", titleBn: "দেবদেবী", nav: "Gods & Goddesses", group: "faith", kinds: ["deity"],
    intro: "Durga, Kali, Saraswati, Lakshmi, Shiva, Krishna, Manasa, Chandi and more — scripture, regional interpretation and ritual." },
  { key: "temples", path: "/temples/", title: "Temples and Pilgrimage", titleBn: "মন্দির ও তীর্থ", nav: "Temples & Pilgrimage", group: "faith", kinds: ["temple"],
    intro: "Shakti Peethas, terracotta temples, Vaishnava centres, Buddhist viharas and historic places of worship." },
  { key: "festivals", path: "/festivals/", title: "Festivals and Rituals", titleBn: "উৎসব ও আচার", nav: "Festivals & Rituals", group: "faith", kinds: ["festival"],
    intro: "Durga Puja, Kali Puja, Poila Boishakh, Nabanna, Jamai Shashthi, Bhai Phonta and the ritual year of Bengal." },
  { key: "folklore", path: "/folklore/", title: "Bengali Folklore", titleBn: "বাংলার লোককথা", nav: "Folklore", group: "faith", kinds: ["folklore"],
    intro: "Mangalkavya, rupkatha, folk deities, ballads and the oral traditions of rural Bengal." },

  { key: "culture", path: "/culture/", title: "Bengali Culture", titleBn: "বাঙালি সংস্কৃতি", nav: "Bengali Culture", group: "culture", kinds: ["culture"],
    intro: "Music, theatre, cinema, crafts, dress, village life, river civilisation and the Bengali diaspora." },
  { key: "language", path: "/language/", title: "Bengali Language", titleBn: "বাংলা ভাষা", nav: "Language", group: "culture", kinds: ["language"],
    intro: "The history of the Bengali language and script, its dialects, and the Language Movement." },
  { key: "literature", path: "/literature/", title: "Literature and Poetry", titleBn: "সাহিত্য ও কবিতা", nav: "Literature & Poetry", group: "culture", kinds: ["literature"],
    intro: "From the Charyapada to the modern novel — a thousand years of Bengali literature." },
  { key: "food", path: "/food/", title: "Food and Cuisine", titleBn: "খাদ্য ও রন্ধন", nav: "Food & Cuisine", group: "culture", kinds: ["food"],
    intro: "Rice and fish, the order of a Bengali meal, sweets, festival foods and regional kitchens." },
  { key: "architecture", path: "/architecture/", title: "Bengali Architecture", titleBn: "বাংলার স্থাপত্য", nav: "Architecture", group: "culture", kinds: ["architecture"],
    intro: "Chala and ratna temples, terracotta, Sultanate mosques, rajbaris and colonial Calcutta." },

  { key: "library", path: "/research-library/", title: "Research Library", titleBn: "গবেষণা গ্রন্থাগার", nav: "Research Library", group: "research",
    intro: "Every source behind every article — with its type, subject and verification status." },
  { key: "about", path: "/about/", title: "About Dear Bangali", titleBn: "আমাদের কথা", nav: "About", group: "research",
    intro: "Our purpose, editorial methodology and the standards we hold ourselves to." },
];

export const sectionByKey = (k: SectionKey) => SECTIONS.find(s => s.key === k)!;
export const GROUP_LABEL: Record<Section["group"], { en: string; bn: string }> = {
  roots: { en: "Roots & Lineage", bn: "শিকড়" },
  history: { en: "History", bn: "ইতিহাস" },
  faith: { en: "Faith & Tradition", bn: "ধর্ম ও ঐতিহ্য" },
  culture: { en: "Culture", bn: "সংস্কৃতি" },
  research: { en: "Research", bn: "গবেষণা" },
};
