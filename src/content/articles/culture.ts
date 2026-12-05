import type { Article } from "@/lib/types";

const meta = { status: "fact_check_pending", updated: "2026-12-05" } as const;
const culture = { ...meta, section: "culture", kind: "culture" } as const;
const food = { ...meta, section: "food", kind: "food" } as const;
const arch = { ...meta, section: "architecture", kind: "architecture" } as const;
const folk = { ...meta, section: "folklore", kind: "folklore" } as const;
const family = { ...meta, section: "family-traditions", kind: "family" } as const;
const concept = { ...meta, section: "gotra", kind: "concept" } as const;

export const CULTURE_ARTICLES: Article[] = [
  // ───────────── Culture ─────────────
  {
    ...culture, slug: "bengali-wedding",
    title: "The Bengali Wedding", titleBn: "বাঙালি বিয়ে",
    answer: "A traditional Bengali Hindu wedding unfolds over several days of rituals, from the aashirbaad blessing and gaye holud turmeric ceremony to the wedding night rites of shubho drishti, mala badal and saptapadi, followed by bou bhaat in the groom's home. Bengali Muslim weddings have their own sequence, including gaye holud, the nikah and the walima. Customs vary considerably between families and regions.",
    body: [
      { heading: "Before the wedding", paragraphs: [
        "Elders of each family bless the bride and groom in the aashirbaad. On the wedding morning, in the Hindu tradition, the bride and groom are anointed with turmeric (gaye holud) — the groom first, with the turmeric then sent to the bride's house along with gifts (tattva).",
        "The bride wears shankha (conch-shell) and pola (red coral-coloured) bangles, given ritually on the wedding morning.",
      ] },
      { heading: "The wedding night", paragraphs: [
        "The bride, carried on a low wooden seat (piri) by her brothers and hiding her face behind betel leaves, circles the groom; she then reveals her face in shubho drishti, the first auspicious glance. Garlands are exchanged (mala badal), followed by sampradan, the giving away of the bride, and the rites before the sacred fire including saptapadi.",
        "The groom traditionally wears a white conical headdress (topor) and the bride a decorated crown (mukut), both made of shola pith.",
      ] },
      { heading: "After the wedding", paragraphs: [
        "On arrival at her new home the bride is welcomed in bou baran; the newly married couple spend the kaal ratri night apart, and the reception known as bou bhaat follows, when the bride serves rice to her new family.",
        "Among Bengali Muslims, gaye holud is also widely observed, followed by the nikah contract and the walima feast.",
      ] },
    ],
    faq: [
      { q: "What is shubho drishti?", a: "The moment in a Bengali Hindu wedding when the bride removes the betel leaves covering her face and the couple look at each other for the first time in the ceremony." },
      { q: "Why do Bengali brides wear shankha and pola?", a: "These conch and red bangles are traditional marks of a married woman in Bengali Hindu culture." },
    ],
    related: ["/culture/traditional-clothing/", "/culture/handicrafts/", "/festivals/jamai-shashthi/", "/family-traditions/bengali-kinship-terms/", "/gotra/what-is-gotra/"],
    refs: ["banglapedia", "inden-marriage-rank"],
  },
  {
    ...culture, slug: "traditional-clothing",
    title: "Traditional Bengali Clothing", titleBn: "বাঙালির ঐতিহ্যবাহী পোশাক",
    answer: "The sari is the defining garment of Bengali women, traditionally worn in the distinctive athpourey style, while men have traditionally worn the dhoti and panjabi or, especially in rural East Bengal, the lungi. Bengal is famous for handloom textiles such as Jamdani, Baluchari, Tant and Garad.",
    body: [
      { heading: "Saris and handlooms", paragraphs: [
        "Jamdani, a finely patterned muslin from the Dhaka region, was inscribed by UNESCO as Intangible Cultural Heritage in 2013. Baluchari saris, from Murshidabad and later Bishnupur, weave narrative scenes into their borders and pallus.",
        "The white sari with a red border, often Garad or Korial silk, is strongly associated with pujas and festivals; everyday cotton tant saris are woven in centres such as Shantipur, Phulia and Dhaniakhali.",
      ] },
      { heading: "Men's clothing", paragraphs: [
        "The dhoti with a kurta-like panjabi remains formal attire for festivals and weddings. The lungi and gamchha (a cotton towel-cloth) are everyday garments in rural Bengal.",
      ] },
    ],
    faq: [{ q: "What is the athpourey style?", a: "A traditional way of draping the sari without front pleats, with the pallu brought over both shoulders, often with a bunch of keys tied to its end." }],
    related: ["/culture/handicrafts/", "/culture/bengali-wedding/"],
    refs: ["banglapedia"],
  },
  {
    ...culture, slug: "baul-tradition", tradition: "baul",
    title: "The Baul Tradition", titleBn: "বাউল",
    answer: "The Bauls are wandering mystic minstrels of Bengal whose songs speak of the divine dwelling within the human body, outside the formal boundaries of religion and caste. Lalon Fakir is the most celebrated Baul poet, and the Baul songs were proclaimed a Masterpiece of the Oral and Intangible Heritage of Humanity by UNESCO in 2005.",
    body: [
      { heading: "Beliefs", paragraphs: [
        "Bauls seek the moner manush, the 'person of the heart', within the body. Their thought draws on Vaishnava Sahajiya, Sufi and Tantric ideas and is transmitted from guru to disciple.",
      ] },
      { heading: "Music", paragraphs: [
        "Bauls sing to the one-stringed ektara, the dotara and the dubki, often while dancing. Kenduli in Birbhum and Lalon's shrine at Kushtia host major Baul gatherings.",
        "Rabindranath Tagore admired and collected Baul songs, which influenced his own music and religious thought.",
      ] },
    ],
    faq: [{ q: "Who was Lalon Fakir?", a: "A Baul mystic and poet of the nineteenth century associated with Kushtia, now in Bangladesh, whose songs remain widely sung." }],
    related: ["/culture/folk-music/", "/religion/vaishnavism/", "/religion/bengali-islam/", "/culture/rabindra-sangeet/"],
    refs: ["dimock-hidden-moon", "banglapedia"],
  },
  {
    ...culture, slug: "folk-music",
    title: "Bengali Folk Music", titleBn: "বাংলার লোকসংগীত",
    answer: "Bengal has a rich folk-music heritage including Baul, Bhatiali, Bhawaiya, Jari, Sari, Kirtan, Gombhira and Jhumur, each linked to particular regions, occupations or occasions. These songs carry the region's devotion, work life and landscape.",
    body: [
      { heading: "Major forms", paragraphs: [
        "Bhatiali, the slow song of boatmen on the great rivers, is most associated with eastern Bengal. Bhawaiya belongs to North Bengal and Cooch Behar. Jari songs, sung in Muslim communities, often narrate the events of Karbala, while Sari songs accompany boat races and work.",
        "Gombhira is a festive song form of Malda, and Jhumur belongs to the western plateau districts such as Purulia.",
      ] },
      { heading: "Collection and revival", paragraphs: [
        "Collectors and performers in the twentieth century, including Abbasuddin Ahmed for Bhawaiya and Bhatiali, carried folk forms to recordings, radio and the stage.",
      ] },
    ],
    faq: [{ q: "What is Bhatiali?", a: "A folk song of the boatmen of Bengal, slow and long-drawn, often expressing longing and the vastness of the rivers." }],
    related: ["/culture/baul-tradition/", "/culture/river-civilisation/", "/culture/village-life/"],
    refs: ["banglapedia"],
  },
  {
    ...culture, slug: "rabindra-sangeet",
    title: "Rabindra Sangeet", titleBn: "রবীন্দ্রসংগীত",
    answer: "Rabindra Sangeet is the body of more than two thousand songs written and composed by Rabindranath Tagore. Drawing on Indian classical, folk, Baul, kirtan and Western influences, the songs are central to Bengali cultural life, and Tagore's songs provide the national anthems of both India and Bangladesh.",
    body: [
      { heading: "Themes", paragraphs: [
        "Tagore grouped his songs by theme — worship (puja), love (prem), nature (prakriti), the seasons, patriotism (swadesh) and others. They were published in the collection Gitabitan.",
      ] },
      { heading: "Legacy", paragraphs: [
        "India's national anthem, Jana Gana Mana, and Bangladesh's, Amar Sonar Bangla, are both Tagore compositions. The songs are taught and performed throughout Bengal and its diaspora.",
      ] },
    ],
    faq: [{ q: "How many songs did Tagore write?", a: "More than two thousand; exact counts vary according to how variants are treated." }],
    related: ["/personalities/rabindranath-tagore/", "/culture/nazrul-geeti/", "/culture/folk-music/"],
    refs: ["tagore-nobel", "banglapedia"],
  },
  {
    ...culture, slug: "nazrul-geeti",
    title: "Nazrul Geeti", titleBn: "নজরুলগীতি",
    answer: "Nazrul Geeti are the songs written and composed by Kazi Nazrul Islam, the 'rebel poet' and national poet of Bangladesh. Numbering in the thousands, they include ghazals, Islamic devotional songs, Shyama Sangeet devoted to Kali, patriotic songs and songs based on classical ragas.",
    body: [
      { heading: "Range", paragraphs: [
        "Nazrul brought the Persian-Urdu ghazal into Bengali and wrote both Islamic devotional songs and Hindu devotional songs, reflecting his vision of shared humanity.",
        "His patriotic and rebellious songs became part of the anti-colonial movement; his song for Eid, 'O Mon Romjaner Oi Rojar Sheshe', is sung every Eid-ul-Fitr in Bangladesh.",
      ] },
    ],
    faq: [{ q: "What is Nazrul Islam's status in Bangladesh?", a: "He is recognised as the national poet of Bangladesh." }],
    related: ["/personalities/kazi-nazrul-islam/", "/culture/rabindra-sangeet/", "/festivals/eid-in-bengal/"],
    refs: ["banglapedia"],
  },
  {
    ...culture, slug: "bengali-cinema",
    title: "Bengali Cinema", titleBn: "বাংলা চলচ্চিত্র",
    answer: "Bengali cinema, centred on Kolkata (Tollygunge) and Dhaka, is one of the most celebrated film traditions in South Asia. It is internationally known above all for Satyajit Ray, whose Pather Panchali (1955) began the Apu Trilogy, and for directors such as Ritwik Ghatak, Mrinal Sen and Zahir Raihan.",
    timeline: [
      { date: "1955", label: "Satyajit Ray's Pather Panchali released", kind: "documented" },
    ],
    body: [
      { heading: "Classic era", paragraphs: [
        "The studio era produced popular stars such as Uttam Kumar and Suchitra Sen. Alongside it, Ray, Ghatak and Sen built an art cinema of world significance.",
        "Ghatak's films, such as Meghe Dhaka Tara, explored the trauma of Partition and displacement.",
      ] },
      { heading: "Two industries", paragraphs: [
        "After 1947 Bengali-language film developed in both Kolkata and Dhaka. Bangladeshi cinema has its own history of popular and independent film.",
      ] },
    ],
    faq: [{ q: "Why is Kolkata's film industry called Tollywood?", a: "After Tollygunge, the south Kolkata neighbourhood where the studios were concentrated." }],
    related: ["/culture/bengali-theatre/", "/literature/"],
    refs: ["banglapedia"],
  },
  {
    ...culture, slug: "bengali-theatre",
    title: "Bengali Theatre", titleBn: "বাংলা নাট্যচর্চা",
    answer: "Bengali theatre ranges from the folk jatra performed in open arenas to the proscenium stage of Kolkata and Dhaka and the group theatre movement. The founding of the public National Theatre in 1872 and the work of the Indian People's Theatre Association in the 1940s are landmarks in its history.",
    body: [
      { heading: "Jatra", paragraphs: [
        "Jatra is a popular travelling theatre with music, dance and melodrama, originating in devotional performance and later embracing historical and social themes. It remains popular in rural Bengal.",
      ] },
      { heading: "Modern stage", paragraphs: [
        "A Bengali-language play staged in Calcutta by the Russian Gerasim Lebedev in 1795 is often cited as the beginning of modern Bengali theatre. Playwrights such as Michael Madhusudan Dutt, Dinabandhu Mitra and Girish Chandra Ghosh shaped the nineteenth-century stage.",
        "In the twentieth century, IPTA's Nabanna (1944) and the group theatre of Sombhu Mitra, Utpal Dutt and Badal Sircar brought new forms and politics to the stage.",
      ] },
    ],
    faq: [{ q: "What is jatra?", a: "A form of popular Bengali folk theatre with music and dramatic dialogue, performed on an open stage surrounded by the audience." }],
    related: ["/culture/bengali-cinema/", "/festivals/nabanna/", "/literature/"],
    refs: ["banglapedia", "sen-sahitya"],
  },
  {
    ...culture, slug: "handicrafts",
    title: "Bengali Handicrafts", titleBn: "বাংলার হস্তশিল্প",
    answer: "Bengal's handicrafts include Nakshi Kantha embroidered quilts, Dokra metal casting, terracotta horses and figures, shola pith ornaments, conch-shell work, Shitalpati mats and fine handloom textiles. Many are practised by hereditary artisan communities.",
    body: [
      { heading: "Notable crafts", paragraphs: [
        "Nakshi Kantha is embroidered on layers of old saris and dhotis, often telling stories through running stitch. Dokra is lost-wax metal casting practised in Bankura, Bardhaman and elsewhere.",
        "The terracotta horses of Bankura, especially from Panchmura, have become an emblem of Bengali craft. Shola, a light spongy pith, is shaped into wedding headgear and decorations for images.",
        "Shitalpati, cool mats woven from murta reed, are associated with Sylhet and Cooch Behar.",
      ] },
    ],
    faq: [{ q: "What is Nakshi Kantha?", a: "A traditional embroidered quilt made from layered old cloth, decorated with running-stitch motifs and scenes." }],
    related: ["/culture/traditional-clothing/", "/architecture/terracotta-art/", "/culture/patachitra/", "/culture/village-life/"],
    refs: ["banglapedia"],
  },
  {
    ...culture, slug: "village-life",
    title: "Village Life in Bengal", titleBn: "বাংলার গ্রামজীবন",
    answer: "For most of its history Bengal has been a land of villages built around rice cultivation, ponds, rivers and the seasonal rhythm of the monsoon. Village life shaped Bengali festivals, food, folk religion, crafts and literature.",
    body: [
      { heading: "Landscape and livelihood", paragraphs: [
        "A typical village combines homesteads with courtyards, ponds (pukur) used for bathing and fish, paddy fields, bamboo groves and a place of worship. The aman, aus and boro rice crops structure the agricultural year.",
      ] },
      { heading: "Social and cultural life", paragraphs: [
        "Village fairs (mela), jatra performances, kirtan, folk songs and storytelling were central to social life. Rural life is portrayed in literature from the Mangalkavya to Bibhutibhushan Bandyopadhyay's Pather Panchali.",
      ] },
    ],
    faq: [{ q: "What role do ponds play in Bengali villages?", a: "Ponds provide water for bathing and household use, irrigation and fish, and are often associated with local rituals." }],
    related: ["/culture/river-civilisation/", "/festivals/nabanna/", "/culture/folk-music/", "/religion/folk-religion-of-bengal/"],
    refs: ["banglapedia", "ray-bangalir-itihas"],
  },
  {
    ...culture, slug: "river-civilisation",
    title: "Bengal as a River Civilisation", titleBn: "নদীমাতৃক বাংলা",
    answer: "Bengal lies on the great delta formed by the Ganga (Padma), Brahmaputra (Jamuna) and Meghna rivers, and its history, economy and culture have been shaped by these rivers. Shifting river courses, fertile silt and waterborne trade made Bengal one of the richest agrarian regions of Asia.",
    body: [
      { heading: "A shifting delta", paragraphs: [
        "Over centuries the main flow of the Ganga shifted eastwards from the Bhagirathi-Hooghly towards the Padma, affecting where cities, ports and agriculture flourished. Historians link this shift to the agrarian expansion of eastern Bengal.",
      ] },
      { heading: "Rivers in culture", paragraphs: [
        "Boats, boatmen's songs, river fish and river goddesses run through Bengali culture. Novels such as Manik Bandyopadhyay's Padma Nadir Majhi centre on life on the rivers.",
      ] },
    ],
    faq: [{ q: "Which rivers form the Bengal delta?", a: "Principally the Ganga (Padma), the Brahmaputra (Jamuna) and the Meghna." }],
    related: ["/culture/village-life/", "/culture/folk-music/", "/food/fish-in-bengali-cuisine/", "/folklore/bonbibi/"],
    refs: ["eaton-rise-of-islam", "banglapedia"],
  },
  {
    ...culture, slug: "bengali-diaspora",
    title: "The Bengali Diaspora", titleBn: "প্রবাসী বাঙালি",
    answer: "Bengalis live around the world, with large communities in other Indian states, the United Kingdom, the Middle East, North America and Southeast Asia. The diaspora maintains Bengali culture through community Durga Pujas, Eid celebrations, Bengali schools, music and literature.",
    body: [
      { heading: "Patterns of migration", paragraphs: [
        "Bengalis have long settled outside Bengal — in Varanasi, Delhi and other Indian cities (the probashi Bengalis), and through seafaring and labour migration. Sylheti migration to Britain grew in the twentieth century, creating large communities in London and other cities.",
        "Partition and the 1971 war also displaced millions of people within the subcontinent.",
      ] },
      { heading: "Culture abroad", paragraphs: [
        "Diaspora communities organise pujas, Poila Boishakh and Eid gatherings and Bengali-language classes; Brick Lane in London is a well-known centre of British Bangladeshi life.",
      ] },
    ],
    faq: [{ q: "Who are probashi Bengalis?", a: "Bengalis living outside Bengal, a term used especially for long-settled communities elsewhere in India." }],
    related: ["/history/partition-of-bengal-1947/", "/festivals/durga-puja/", "/family-archives/"],
    refs: ["banglapedia"],
  },
  {
    ...culture, slug: "patachitra",
    title: "Bengal Patachitra", titleBn: "পটচিত্র",
    answer: "Bengal Patachitra is a tradition of painted scrolls made by the Patua (chitrakar) community, who unroll them while singing the story depicted (pater gaan). Centres such as Naya village in Pingla, Paschim Medinipur, continue the tradition, depicting deities, epics, folk tales and contemporary events.",
    body: [
      { heading: "Painters and songs", paragraphs: [
        "The Patuas are a community with both Hindu and Muslim elements in their identity and practice. Traditionally they travelled from village to village performing their scrolls.",
        "Scrolls depict subjects such as Durga, Manasa, Chandi, Krishna-lila, the Ramayana and Satya Pir, and increasingly social messages and current events.",
      ] },
      { heading: "Materials", paragraphs: [
        "Painters traditionally use natural pigments on paper or cloth stitched into long scrolls (jorano pat) or single square paintings (chouko pat).",
      ] },
    ],
    faq: [{ q: "What is pater gaan?", a: "The song a Patua sings while unrolling a scroll, narrating the story painted on it." }],
    related: ["/culture/kalighat-painting/", "/gods-and-goddesses/goddess-durga/", "/folklore/manasa-mangal/", "/culture/handicrafts/"],
    refs: ["banglapedia"],
  },
  {
    ...culture, slug: "kalighat-painting",
    title: "Kalighat Painting", titleBn: "কালীঘাট পটচিত্র",
    answer: "Kalighat painting is a nineteenth-century school of watercolour painting on paper that developed near the Kalighat temple in Calcutta. Created by Patua artists for pilgrims and visitors, it depicted deities and lively satirical scenes of urban life in bold, sweeping lines.",
    body: [
      { heading: "Style and subjects", paragraphs: [
        "Kalighat painters used broad, fluid brushstrokes, flat colour and shading, often on mill-made paper. Subjects included Kali, Durga, Shiva, Krishna, scenes from the epics, and caricatures of babus, courtesans and contemporary scandals.",
      ] },
      { heading: "Legacy", paragraphs: [
        "The tradition declined in the early twentieth century with competition from cheap prints. Large collections are held in museums such as the Victoria and Albert Museum in London, and the style influenced modern artists including Jamini Roy.",
      ] },
    ],
    faq: [{ q: "Where can Kalighat paintings be seen?", a: "Major collections exist in museums in Kolkata, London and elsewhere; editors should verify current holdings." }],
    related: ["/temples/kalighat/", "/culture/patachitra/", "/gods-and-goddesses/goddess-kali/"],
    refs: ["banglapedia"],
  },

  // ───────────── Food ─────────────
  {
    ...food, slug: "bengali-cuisine",
    title: "Bengali Cuisine", titleBn: "বাঙালি রান্না",
    answer: "Bengali cuisine is built on rice and fish, flavoured with mustard oil, mustard paste and the five-spice blend panch phoron. A traditional meal is served in a sequence of courses, from bitter shukto to dal, vegetables, fish, meat, chutney and sweets.",
    body: [
      { heading: "The order of a meal", paragraphs: [
        "A formal Bengali meal moves from bitter (such as shukto) through lentils and fried vegetables (bhaja), vegetable dishes, fish, and meat, to chutney, papad and finally sweets and mishti doi.",
      ] },
      { heading: "Ingredients and techniques", paragraphs: [
        "Mustard oil, mustard paste, poppy seed (posto), panch phoron (fenugreek, nigella, cumin, black mustard and fennel, or radhuni in some households) and green chillies are characteristic. Techniques include jhol (light curry), jhal (hot mustard curry), dalna, ghonto and paturi (steamed in leaves).",
      ] },
      { heading: "Regional variety", paragraphs: [
        "East Bengali (Bangal) and West Bengali (Ghoti) cooking differ in their use of sweetness, dried fish (shutki) and certain vegetables, and the two traditions are the subject of affectionate rivalry. Muslim Bengali cooking, Dhaka's Mughlai-influenced dishes and the cuisines of Chittagong and Sylhet add further diversity.",
      ] },
    ],
    faq: [{ q: "What is panch phoron?", a: "A Bengali whole-spice mix, usually fenugreek, nigella, cumin, black mustard and fennel seeds, tempered in hot oil." }],
    related: ["/food/fish-in-bengali-cuisine/", "/food/bengali-sweets/", "/food/festival-foods/"],
    refs: ["banglapedia"],
  },
  {
    ...food, slug: "bengali-sweets",
    title: "Bengali Sweets", titleBn: "বাংলার মিষ্টি",
    answer: "Bengal is famous for its sweets, many made from chhana (fresh curdled milk cheese), such as rosogolla, sandesh, chomchom and rasmalai, along with mishti doi (sweet yoghurt) and pithe made with jaggery. Seasonal nolen gur (date-palm jaggery) flavours many winter sweets.",
    body: [
      { heading: "Chhana sweets", paragraphs: [
        "The widespread use of chhana in confectionery is a distinctive feature of Bengali (and Odia) sweets. Sandesh ranges from soft makha sandesh to firmer kora pak varieties moulded into shapes.",
        "Famous local sweets include the chomchom of Porabari (Tangail), the mihidana and sitabhog of Bardhaman, and the joynagarer moa of South 24 Parganas.",
      ] },
      { heading: "Sweets and social life", paragraphs: [
        "Sweets are offered to deities, exchanged at Bijaya and given on any happy occasion. Sweet shops (mishtir dokan) are institutions in every neighbourhood.",
      ] },
    ],
    faq: [{ q: "What is nolen gur?", a: "Fresh jaggery made from the sap of the date palm in early winter, prized for its flavour in sweets." }],
    related: ["/food/bengali-cuisine/", "/festivals/poush-parbon/", "/food/festival-foods/"],
    refs: ["banglapedia"],
  },
  {
    ...food, slug: "festival-foods",
    title: "Festival Foods of Bengal", titleBn: "উৎসবের খাবার",
    answer: "Each Bengali festival has its own foods: khichuri bhog and labra during Durga Puja, narkel naru for Lakshmi Puja, pithe for Poush Sankranti, shemai for Eid and lavish feasts for Jamai Shashthi. Many of these dishes are first offered to deities or shared in community meals.",
    body: [
      { heading: "Puja foods", paragraphs: [
        "Bhog — food offered to the deity and then shared — often includes khichuri (rice and lentils), labra (mixed vegetables), chutney and payesh (rice pudding). Vegetarian bhog is served at many community pujas.",
      ] },
      { heading: "Seasonal feasts", paragraphs: [
        "Winter brings pithe and nolen gur sweets; summer brings mangoes for Jamai Shashthi; Eid tables feature shemai, pulao and korma.",
      ] },
    ],
    faq: [{ q: "What is bhog?", a: "Food ritually offered to a deity and afterwards distributed as blessed food (prasad)." }],
    related: ["/festivals/durga-puja/", "/festivals/poush-parbon/", "/festivals/jamai-shashthi/", "/festivals/eid-in-bengal/", "/food/bengali-sweets/"],
    refs: ["banglapedia"],
  },
  {
    ...food, slug: "fish-in-bengali-cuisine",
    title: "Fish in Bengali Cuisine", titleBn: "বাঙালির মাছ",
    answer: "Fish is central to Bengali food and identity, captured in the saying 'machhe-bhate Bangali' (rice and fish make a Bengali). The hilsa (ilish) is the most prized fish, alongside rui, katla, bhetki, prawns, and many small river and pond fish.",
    body: [
      { heading: "Hilsa", paragraphs: [
        "Ilish is the national fish of Bangladesh and is cooked in mustard (shorshe ilish), steamed in banana leaf (ilish paturi) or simply fried. Hilsa from the Padma is especially esteemed.",
      ] },
      { heading: "Fish in ritual", paragraphs: [
        "Fish is considered auspicious in many Bengali Hindu ceremonies: a whole fish is sent as part of wedding gifts (tattva), and fish is part of festive meals on many occasions.",
      ] },
    ],
    faq: [{ q: "Is fish eaten by Bengali Brahmins?", a: "Yes. Unlike in many parts of India, fish is commonly eaten by Bengali Hindus across communities, including most Brahmins." }],
    related: ["/food/bengali-cuisine/", "/culture/river-civilisation/", "/culture/bengali-wedding/"],
    refs: ["banglapedia"],
  },

  // ───────────── Architecture ─────────────
  {
    ...arch, slug: "bengal-temple-architecture",
    title: "Bengali Temple Architecture: Chala and Ratna", titleBn: "বাংলার মন্দির স্থাপত্য: চালা ও রত্ন",
    answer: "Bengali temples developed distinctive forms derived from the curved thatched roofs of village huts. The main types are the chala (with sloping curved roofs, such as do-chala, char-chala and at-chala), the jor-bangla (two joined huts) and the ratna (with one or more spires, such as pancharatna and navaratna).",
    body: [
      { heading: "Chala temples", paragraphs: [
        "The do-chala has two sloping roof segments, the char-chala four and the at-chala eight in two tiers. The curved cornice imitates the bending eaves of thatched bamboo huts designed for heavy monsoon rain.",
      ] },
      { heading: "Jor-bangla and ratna temples", paragraphs: [
        "The jor-bangla joins two do-chala structures side by side, as in the Keshta Rai temple at Bishnupur. Ratna temples crown a curved roof with spires; the navaratna Dakshineswar temple has nine.",
        "Many temples built from the sixteenth to the nineteenth centuries are decorated with terracotta panels.",
      ] },
      { heading: "Earlier temples", paragraphs: [
        "Older stone temples of the rekha deul type, with curvilinear towers, survive in western Bengal, as at Barakar and Bahulara.",
      ] },
    ],
    faq: [{ q: "Why do Bengali temples have curved roofs?", a: "They imitate the curved thatched roofs of Bengali village huts, which shed heavy rain." }],
    related: ["/temples/bishnupur-terracotta-temples/", "/architecture/terracotta-art/", "/temples/dakshineswar-kali-temple/", "/temples/kantajew-temple/"],
    refs: ["mccutchion-temples", "asi"],
  },
  {
    ...arch, slug: "terracotta-art",
    title: "Terracotta Art of Bengal", titleBn: "বাংলার টেরাকোটা শিল্প",
    answer: "Terracotta — fired clay — has been used in Bengal for sculpture and architectural decoration for well over two thousand years, from early historic plaques at sites such as Chandraketugarh to the richly ornamented brick temples of the seventeenth to nineteenth centuries.",
    body: [
      { heading: "Early terracotta", paragraphs: [
        "Terracotta plaques and figurines have been found at early historic sites such as Chandraketugarh and Tamralipta. The temple at Paharpur carried rows of terracotta plaques in the Pala period.",
      ] },
      { heading: "Temple terracotta", paragraphs: [
        "Late medieval temples in Bishnupur, Kantanagar, Bardhaman, Hooghly and elsewhere display terracotta panels showing gods, epics, Krishna-lila, hunting, warfare, boats, Europeans and village life — a rich visual record of their times.",
      ] },
    ],
    faq: [{ q: "Why is terracotta common in Bengal?", a: "Alluvial clay is abundant while building stone is scarce in much of the delta." }],
    related: ["/temples/bishnupur-terracotta-temples/", "/temples/kantajew-temple/", "/temples/somapura-mahavihara/", "/architecture/bengal-temple-architecture/"],
    refs: ["mccutchion-temples", "unesco-paharpur", "banglapedia"],
  },
  {
    ...arch, slug: "sultanate-architecture",
    title: "Architecture of the Bengal Sultanate", titleBn: "সুলতানি স্থাপত্য",
    answer: "The Bengal Sultanate (14th–16th centuries) developed a distinctive regional Islamic architecture of brick mosques and tombs with curved cornices, corner towers, multiple domes and terracotta or carved-brick decoration. Key examples include the Adina Mosque at Pandua, the Sixty Dome Mosque at Bagerhat and the monuments of Gaur.",
    body: [
      { heading: "Characteristics", paragraphs: [
        "Bengal Sultanate builders adapted the curved roof of the Bengali hut to masonry and combined it with domes and arches. Thick brick walls, engaged corner towers and richly decorated mihrabs are common.",
        "The Eklakhi tomb at Pandua and the Choto Sona and Boro Sona mosques of Gaur illustrate the style.",
      ] },
    ],
    faq: [{ q: "What is distinctive about Bengal Sultanate mosques?", a: "Their curved cornices borrowed from Bengali hut roofs, brick construction and multiple domes." }],
    related: ["/temples/adina-mosque/", "/temples/sixty-dome-mosque/", "/history/bengal-sultanate/", "/religion/bengali-islam/"],
    refs: ["unesco-bagerhat", "eaton-rise-of-islam", "asi"],
  },
  {
    ...arch, slug: "rajbaris",
    title: "Rajbaris: Palaces of Bengal's Zamindars", titleBn: "রাজবাড়ি",
    answer: "Rajbaris are the palatial residences of Bengal's rajas and zamindars, built mostly in the eighteenth to early twentieth centuries. They typically combine European neoclassical façades with courtyards and a thakur-dalan (shrine hall) for family worship, especially Durga Puja.",
    body: [
      { heading: "Form and function", paragraphs: [
        "The thakur-dalan, an arcaded hall facing a courtyard, was the setting for the family Durga Puja. Wealthy families added colonnaded façades, ballrooms and gardens.",
        "Examples include the Shobhabazar Rajbari in Kolkata, the Cooch Behar Palace and Itachuna Rajbari, and the many rajbaris of Bangladesh such as those at Natore and Puthia.",
      ] },
    ],
    faq: [{ q: "What is a thakur-dalan?", a: "A pillared shrine hall in a Bengali mansion where the family deity is worshipped and the Durga Puja is held." }],
    related: ["/festivals/durga-puja/", "/architecture/colonial-calcutta-architecture/"],
    refs: ["banglapedia"],
  },
  {
    ...arch, slug: "colonial-calcutta-architecture",
    title: "Colonial Architecture of Calcutta", titleBn: "ঔপনিবেশিক কলকাতার স্থাপত্য",
    answer: "As capital of British India until 1911, Calcutta acquired a large stock of colonial buildings in neoclassical, Gothic Revival and Indo-Saracenic styles, including Writers' Building, the High Court, St Paul's Cathedral and the Victoria Memorial.",
    body: [
      { heading: "Landmarks", paragraphs: [
        "Writers' Building, originally built for East India Company clerks, later housed the West Bengal government secretariat. The Victoria Memorial, in white marble, was opened in 1921.",
        "North Calcutta's merchant mansions blend European façades with Bengali courtyard plans.",
      ] },
    ],
    faq: [{ q: "When did Calcutta stop being the capital of British India?", a: "The capital was moved to Delhi in 1911 (announced that year, with New Delhi inaugurated in 1931)." }],
    related: ["/architecture/rajbaris/", "/history/european-settlements/", "/history/east-india-company/"],
    refs: ["banglapedia"],
  },

  // ───────────── Folklore ─────────────
  {
    ...folk, slug: "manasa-mangal", tradition: "folk",
    title: "Manasa Mangal", titleBn: "মনসামঙ্গল",
    answer: "Manasa Mangal is a genre of Bengali narrative poetry celebrating the snake goddess Manasa. Its central story tells how Manasa wins the worship of the merchant Chand Sadagar after his son Lakhindar dies and is restored to life through the devotion of his wife Behula.",
    body: [
      { heading: "Poets and versions", paragraphs: [
        "Many poets composed versions, including Bijay Gupta, Narayan Deb and Ketakadas Kshemananda; the story is often called Padmapuran in eastern Bengal. Dating of individual poets is debated.",
      ] },
      { heading: "The story", paragraphs: [
        "Chand refuses to worship Manasa, and she destroys his ships and sons. Despite an iron bridal chamber, Lakhindar is bitten on his wedding night. Behula floats with his body on a raft to the heavens, wins the gods' favour by her dancing, and secures his revival and Chand's grudging worship of Manasa.",
      ] },
    ],
    faq: [{ q: "Why does Chand Sadagar worship Manasa with his left hand?", a: "In many versions he finally offers worship but, unwilling to fully submit, does so with his left hand — a detail emphasising his defiance." }],
    related: ["/gods-and-goddesses/goddess-manasa/", "/folklore/chandi-mangal/", "/culture/patachitra/"],
    refs: ["sen-sahitya"],
  },
  {
    ...folk, slug: "chandi-mangal", tradition: "folk",
    title: "Chandi Mangal", titleBn: "চণ্ডীমঙ্গল",
    answer: "Chandi Mangal is a genre of Bengali narrative poetry in praise of the goddess Chandi. The version by Mukundaram Chakravarti, known as Kavikankan, from the late sixteenth century, is the most celebrated and is valued as a portrait of medieval Bengali society.",
    body: [
      { heading: "The stories", paragraphs: [
        "In the hunter's tale (akhetik khanda), Chandi blesses the poor hunter Kalketu and his wife Phullara with wealth and a kingdom. In the merchant's tale (banik khanda), the merchant Dhanapati and his son Srimanta voyage overseas and are rescued by the goddess.",
      ] },
      { heading: "Historical value", paragraphs: [
        "Mukundaram's poem describes markets, trades, famine, administration and daily life, and historians use it as a source on late medieval Bengal.",
      ] },
    ],
    faq: [{ q: "Who wrote the most famous Chandi Mangal?", a: "Mukundaram Chakravarti, known as Kavikankan." }],
    related: ["/gods-and-goddesses/goddess-chandi/", "/folklore/manasa-mangal/"],
    refs: ["sen-sahitya"],
  },
  {
    ...folk, slug: "thakurmar-jhuli",
    title: "Thakurmar Jhuli", titleBn: "ঠাকুরমার ঝুলি",
    answer: "Thakurmar Jhuli ('Grandmother's Bag') is a classic collection of Bengali fairy tales compiled by Dakshinaranjan Mitra Majumdar and first published in 1907, with a preface by Rabindranath Tagore. It preserves rupkatha folk tales of princes, demons and magical birds.",
    body: [
      { heading: "The collection", paragraphs: [
        "Mitra Majumdar collected tales from oral storytelling in rural Bengal and retold them in lively prose and rhyme. Stories such as 'Lalkamal Nilkamal' and 'Byangoma Byangomi' became staples of Bengali childhood.",
      ] },
    ],
    faq: [{ q: "When was Thakurmar Jhuli published?", a: "In 1907." }],
    related: ["/folklore/rupkatha/", "/personalities/rabindranath-tagore/"],
    refs: ["sen-sahitya", "banglapedia"],
  },
  {
    ...folk, slug: "rupkatha",
    title: "Rupkatha: Bengali Fairy Tales", titleBn: "রূপকথা",
    answer: "Rupkatha are traditional Bengali fairy tales, told orally by grandmothers and storytellers, featuring princes and princesses, rakkhosh (demons), magical birds and enchanted kingdoms beyond 'seven seas and thirteen rivers'.",
    body: [
      { heading: "Characters and motifs", paragraphs: [
        "Common figures include the rajputtur (prince), rajkanya (princess), the rakkhoshi queen, the wise birds Byangoma and Byangomi, and the pakkhiraj flying horse. Tales often begin with formulaic openings and end with rhyming closings.",
      ] },
    ],
    faq: [{ q: "What does 'rupkatha' mean?", a: "Literally 'tales of beauty' or 'wonder tales' — the Bengali term for fairy tales." }],
    related: ["/folklore/thakurmar-jhuli/", "/culture/village-life/"],
    refs: ["banglapedia"],
  },
  {
    ...folk, slug: "bonbibi", tradition: "folk",
    title: "Bonbibi, Lady of the Forest", titleBn: "বনবিবি",
    answer: "Bonbibi is the guardian spirit of the Sundarbans mangrove forest, venerated by both Hindus and Muslims who enter the forest to fish, collect honey or wood. Her legend tells how she protects the poor boy Dukhe from the tiger-demon Dakkhin Rai.",
    body: [
      { heading: "The legend", paragraphs: [
        "In the narrative known as Bonbibi Johuranama, Bonbibi and her brother Shah Jangali come to the forest and divide it with Dakkhin Rai, who takes the form of a tiger. When Dukhe is abandoned to the tiger, his prayer brings Bonbibi to rescue him.",
      ] },
      { heading: "Worship", paragraphs: [
        "Forest workers pray at Bonbibi shrines before entering the Sundarbans. Her worship is a notable example of shared religious practice in Bengal.",
      ] },
    ],
    faq: [{ q: "Who worships Bonbibi?", a: "People of all faiths living around the Sundarbans, especially those who work in the forest." }],
    related: ["/religion/folk-religion-of-bengal/", "/religion/bengali-islam/", "/culture/river-civilisation/"],
    refs: ["banglapedia"],
  },

  // ───────────── Family traditions ─────────────
  {
    ...family, slug: "annaprashan",
    title: "Annaprashan: A Child's First Rice", titleBn: "অন্নপ্রাশন",
    answer: "Annaprashan, also called mukhe bhaat, is the Bengali Hindu ceremony in which a baby is fed rice for the first time, usually around six months for boys and seven for girls, though customs vary. It is a family celebration with rituals and a feast.",
    body: [
      { heading: "The ceremony", paragraphs: [
        "The baby is dressed in new clothes and fed payesh and rice by a maternal uncle or another elder. In a popular custom, the child is offered objects such as a book, a pen, soil and money, and the item touched first is playfully read as a sign of future inclination.",
      ] },
    ],
    faq: [{ q: "Who feeds the baby at annaprashan?", a: "Often the maternal uncle (mama), though family customs differ." }],
    related: ["/family-traditions/bengali-kinship-terms/", "/family-traditions/upanayan/"],
    refs: ["banglapedia"],
  },
  {
    ...family, slug: "upanayan",
    title: "Upanayan: The Sacred Thread Ceremony", titleBn: "উপনয়ন",
    answer: "Upanayan is the Hindu initiation ceremony in which a boy receives the sacred thread (paite) and the Gayatri mantra, traditionally marking the start of Vedic study. In Bengal it is mainly observed in Brahmin families, and the initiate spends a period of seclusion before returning to family life.",
    body: [
      { heading: "The rite", paragraphs: [
        "The boy's head is shaved, and he is invested with the thread by a priest and whispered the mantra by his guru, often his father. He then begs for alms (bhiksha), symbolically from his mother first, and spends three days in seclusion.",
      ] },
      { heading: "Gotra in ritual", paragraphs: [
        "The family's gotra is recited in this and many other rituals. This is a ritual use of a traditional lineage identity and is not, by itself, genealogical evidence.",
      ] },
    ],
    faq: [{ q: "What is a paite?", a: "The Bengali word for the sacred thread worn by an initiated man." }],
    related: ["/gotra/what-is-gotra/", "/family-traditions/annaprashan/"],
    refs: ["banglapedia"],
  },
  {
    ...family, slug: "shraddha",
    title: "Shraddha: Rites for the Departed", titleBn: "শ্রাদ্ধ",
    answer: "Shraddha is the set of Hindu rituals performed to honour and nourish deceased ancestors, beginning with the funeral rites and the shraddha ceremony after a period of mourning, and continuing with annual observances and offerings on Mahalaya. In Bengal the period of mourning varies by community.",
    body: [
      { heading: "After a death", paragraphs: [
        "Mourners observe restrictions on food and dress (the habishyi diet) during the mourning period, ending with the shraddha ceremony and a feast (niyambhanga) that marks the return to normal life.",
      ] },
      { heading: "Remembering ancestors", paragraphs: [
        "On Mahalaya, many Bengalis offer tarpan — water offerings to ancestors — at riversides. The names and gotra of ancestors may be recited, making family memory part of ritual.",
      ] },
    ],
    faq: [{ q: "What is tarpan?", a: "An offering of water, often with sesame, made to ancestors, especially on Mahalaya." }],
    related: ["/festivals/durga-puja/", "/gotra/what-is-gotra/", "/family-archives/"],
    refs: ["banglapedia"],
  },
  {
    ...family, slug: "family-deities-kuladevata",
    title: "Family Deities (Kuladevata)", titleBn: "কুলদেবতা",
    answer: "A kuladevata or griha-devata is a deity worshipped by a family or lineage across generations, often installed in the household shrine. Many Bengali families have a family deity such as a form of Krishna, Kali, Shiva or a shalagram, whose worship is passed down along with family traditions.",
    body: [
      { heading: "In the household", paragraphs: [
        "The family deity may be worshipped daily by family members or a priest. In larger joint families and rajbaris, family deities had dedicated temples and endowments.",
        "Knowledge of the family deity can be a valuable clue in family history research, but it is family tradition rather than documentary proof of descent.",
      ] },
    ],
    faq: [{ q: "Can a kuladevata help trace ancestry?", a: "It can suggest lines of enquiry, but on its own it is family tradition, not proof of a lineage." }],
    related: ["/family-archives/", "/discover-your-roots/", "/architecture/rajbaris/"],
    refs: ["banglapedia"],
  },
  {
    ...family, slug: "bengali-kinship-terms",
    title: "Bengali Kinship Terms", titleBn: "বাংলা আত্মীয়তার সম্বোধন",
    answer: "Bengali has a detailed vocabulary for relatives that distinguishes maternal from paternal kin and older from younger relatives — for example kaka (father's younger brother), jethu (father's elder brother), mama (mother's brother), pishi (father's sister) and mashi (mother's sister).",
    body: [
      { heading: "Common terms", paragraphs: [
        "Parents: baba, ma. Grandparents: thakurda/dadu and thakuma (paternal), dadu and didima (maternal); Bengali Muslim families commonly use dada and dadi (paternal) and nana and nani (maternal).",
        "Siblings: dada (elder brother), didi (elder sister), boudi (elder brother's wife), jamaibabu (elder sister's husband). Uncles and aunts: jethu/jethamoshai and jethima, kaka and kakima, mama and mami, mesomoshai and mashi, pisemoshai and pishi.",
      ] },
      { heading: "Why it matters for family history", paragraphs: [
        "These precise terms help families record relationships accurately in oral histories and family trees.",
      ] },
    ],
    faq: [{ q: "What is the difference between mashi and pishi?", a: "Mashi is the mother's sister; pishi is the father's sister." }],
    related: ["/family-archives/", "/culture/bengali-wedding/", "/festivals/bhai-phonta/"],
    refs: ["chatterji-odbl"],
  },

  // ───────────── Gotra concepts ─────────────
  {
    ...concept, slug: "what-is-gotra",
    title: "What Is a Gotra?", titleBn: "গোত্র কী?",
    answer: "A gotra is a traditional Hindu lineage identity that links a family, through the male line, to an ancient rishi (sage) such as Kashyapa, Bharadvaja or Shandilya. It is used mainly in ritual and in marriage rules, and it is a matter of religious tradition rather than independently documented genealogy.",
    body: [
      { heading: "Meaning", paragraphs: [
        "In traditional belief, members of a gotra descend from a common rishi ancestor. The gotra is recited in rituals such as pujas, upanayan, weddings and shraddha.",
        "Traditionally, marriage within the same gotra (sagotra marriage) has been avoided in many communities, though practices vary and law does not require this.",
      ] },
      { heading: "Tradition versus documentation", paragraphs: [
        "The descent of a living family from a Vedic rishi cannot be verified with historical records. Dear Bangali therefore presents gotra as a traditional and religious identity, distinguishing it from lineages that are traceable in documents such as kulajis, land records or genealogical registers.",
      ] },
      { heading: "Gotra and surnames", paragraphs: [
        "A gotra cannot be inferred from a surname. Families sharing a surname often belong to different gotras, and families of the same gotra carry many different surnames. A family's gotra is known only from its own tradition or records.",
      ] },
    ],
    faq: [
      { q: "Can I find my gotra from my surname?", a: "No. Surnames do not determine gotra. Ask elder relatives, family priests or check family documents such as old ritual records." },
      { q: "Do all Bengalis have a gotra?", a: "Gotra is primarily a Hindu tradition and is not used by every community; many families' gotra is unknown or unrecorded." },
    ],
    related: ["/gotra/gotra-and-pravara/", "/gotra/kula-and-kulapanjika/", "/gotra/", "/discover-your-roots/", "/surnames/"],
    refs: ["inden-marriage-rank"],
  },
  {
    ...concept, slug: "gotra-and-pravara",
    title: "What Is the Difference Between Gotra and Pravara?", titleBn: "গোত্র ও প্রবরের পার্থক্য",
    answer: "A gotra names the rishi from whom a lineage traditionally descends, while the pravara is a short list of the most illustrious rishis in that lineage, recited in ritual. Each gotra is traditionally associated with a pravara of one, two, three or five rishis.",
    body: [
      { heading: "Pravara in ritual", paragraphs: [
        "In traditional Vedic ritual, the sacrificer's pravara was recited to invoke the ancestral rishis. In Bengali practice, a person's pravara is still recited in some ceremonies, especially weddings and upanayan.",
      ] },
      { heading: "Sources and variation", paragraphs: [
        "Lists of gotras and pravaras appear in Sanskrit ritual literature, but versions differ, and family-held pravara lists may not match published ones. Dear Bangali records the pravara a family reports as family tradition, without assigning one from a table.",
      ] },
    ],
    faq: [{ q: "Is pravara the same for everyone in a gotra?", a: "Traditionally it is associated with the gotra, but texts and family traditions vary, so it should be recorded as the family reports it." }],
    related: ["/gotra/what-is-gotra/", "/gotra/kula-and-kulapanjika/", "/family-traditions/upanayan/"],
    refs: ["inden-marriage-rank"],
  },
  {
    ...concept, slug: "kula-and-kulapanjika",
    title: "What Is a Kula and a Kulapanjika?", titleBn: "কুল ও কুলপঞ্জিকা",
    answer: "In Bengal, a kula is a family lineage or clan, and a kulapanjika or kulaji is a genealogical text compiled by professional genealogists (ghatakas) that records lineages, ranks and marriages, especially among Brahmin and Kayastha families. These texts are important historical sources, but their accounts of early origins require critical reading.",
    body: [
      { heading: "Kulaji literature", paragraphs: [
        "Kulaji texts, largely compiled from the late medieval period onwards, describe the origins and ranking of lineages, the institution of kulinism, and marriage alliances. Ghatakas also acted as marriage brokers.",
      ] },
      { heading: "Using kulajis critically", paragraphs: [
        "Historians such as Ronald Inden have shown how kulajis reflect the social concerns of the periods in which they were written. Their narratives of distant origins — such as the arrival of ancestors from Kanauj — are best treated as traditional accounts rather than established fact, while records of more recent generations can be more directly useful.",
      ] },
    ],
    faq: [{ q: "Where can kulapanjikas be found?", a: "Some are held by families, some have been printed, and manuscripts are held in libraries and archives; editors will add verified holdings to the Research Library." }],
    related: ["/gotra/rarhi-and-varendra-traditions/", "/gotra/bengali-genealogical-records/", "/gotra/what-is-gotra/"],
    refs: ["inden-marriage-rank", "asiatic-society-kolkata"],
  },
  {
    ...concept, slug: "rarhi-and-varendra-traditions",
    title: "Rarhi and Varendra Brahmin Traditions", titleBn: "রাঢ়ী ও বারেন্দ্র ব্রাহ্মণ",
    answer: "Rarhi and Varendra are the two main divisions of Bengali Brahmins, named after the historical regions of Rarh (west of the Bhagirathi) and Varendra (north Bengal). Their genealogical traditions, recorded in kulaji texts, trace origins to Brahmins invited from outside Bengal, an account historians treat as tradition rather than established history.",
    body: [
      { heading: "The traditional account", paragraphs: [
        "According to kulaji tradition, a king Adisura invited five Brahmins from Kanauj, from whom the Rarhi and Varendra Brahmins descend; the Sena king Ballal Sena is credited with organising kulinism. The historicity of Adisura and of this migration is debated.",
      ] },
      { heading: "Surnames and identity", paragraphs: [
        "Surnames such as Mukhopadhyay, Bandyopadhyay, Chattopadhyay and Gangopadhyay are popularly associated with Rarhi tradition, and Lahiri, Bhaduri, Sanyal, Maitra and Bagchi with Varendra tradition. Such associations are tendencies reported in tradition and scholarship, not rules: a surname does not establish a person's community, gotra or ancestry.",
      ] },
    ],
    faq: [{ q: "Does my surname make me Rarhi or Varendra?", a: "No. Surnames are associated with these traditions only loosely; community identity is known from family tradition and records, not from a surname." }],
    related: ["/gotra/kula-and-kulapanjika/", "/ancient-bengal/rarh/", "/surnames/", "/dynasties/sena-dynasty/"],
    refs: ["inden-marriage-rank", "majumdar-hob-1"],
  },
  {
    ...concept, slug: "bengali-genealogical-records",
    title: "Bengali Genealogical Records: A Research Guide", titleBn: "বাঙালির বংশলতিকা ও নথি",
    answer: "Records useful for Bengali family history include family-held genealogies (bangshalatika), kulaji texts, land and revenue records, court records, school and university registers, colonial-era directories, census and electoral records, and pilgrimage registers kept by priests (pandas) at sites such as Gaya and Varanasi. Each has different reliability and accessibility.",
    body: [
      { heading: "Family and community sources", paragraphs: [
        "Start with the family: elders' recollections, handwritten lists of names, horoscopes (kushthi), letters and photographs. Record who said what and when — oral history is valuable but should be labelled as such.",
      ] },
      { heading: "Archival sources", paragraphs: [
        "Land settlement records, zamindari papers, court cases, gazetteers and colonial registers can document named ancestors and places. National and state archives, and district record rooms, hold many of these materials.",
      ] },
      { heading: "Evaluating evidence", paragraphs: [
        "Dear Bangali distinguishes documented facts, scholarly interpretations, traditional beliefs, oral histories and uncertain claims. A gotra, a surname or a family legend is a starting point for research, not a conclusion.",
      ] },
    ],
    faq: [{ q: "Where should I begin researching my Bengali family history?", a: "With living relatives and family papers, then with the ancestral village and district's land and archival records." }],
    related: ["/discover-your-roots/", "/family-archives/", "/research-library/", "/gotra/kula-and-kulapanjika/"],
    refs: ["district-gazetteers", "nai-abhilekh", "census-india", "inden-marriage-rank"],
  },
];
