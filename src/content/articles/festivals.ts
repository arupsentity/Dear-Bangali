import type { Article } from "@/lib/types";

const base = { section: "festivals", kind: "festival", status: "fact_check_pending", updated: "2026-12-05" } as const;

export const FESTIVAL_ARTICLES: Article[] = [
  {
    ...base, slug: "durga-puja", tradition: "shakta",
    title: "Durga Puja", titleBn: "দুর্গাপূজা",
    answer: "Durga Puja is the autumn worship of the goddess Durga and the biggest festival of Bengal, held over several days in the month of Ashwin (September–October). It combines religious ritual with art, music, food and community life, and Durga Puja in Kolkata was inscribed on UNESCO's Representative List of the Intangible Cultural Heritage of Humanity in 2021.",
    timeline: [
      { date: "2021", label: "Durga Puja in Kolkata inscribed on UNESCO's Representative List of Intangible Cultural Heritage", kind: "documented" },
    ],
    facts: [
      { label: "When", value: "Ashwin (Sept–Oct); main days Shashthi to Dashami" },
      { label: "Deity", value: "Durga with Lakshmi, Saraswati, Ganesha and Kartikeya" },
      { label: "Key rites", value: "Bodhon, Navapatrika snan, Sandhi Puja, Kumari Puja (in some pujas), Sindur Khela, Bisarjan" },
    ],
    body: [
      { heading: "The days of the puja", paragraphs: [
        "The festival begins with Mahalaya, which marks the start of Devi Paksha. Worship proper runs from Shashthi, when the goddess is awakened (bodhon), through Saptami, Ashtami and Navami, to Bijaya Dashami, when the images are immersed in rivers or ponds.",
        "Sandhi Puja, performed at the juncture of Ashtami and Navami, commemorates the moment of the goddess's fiercest battle and is often marked with 108 lamps and lotuses.",
      ] },
      { heading: "Home and community", paragraphs: [
        "Household pujas in old zamindar families (bonedi bari) preserve older ritual practices, while community pujas (sarbojanin) organised by neighbourhood committees grew from the early twentieth century and now dominate the festival.",
        "Contemporary theme pandals and images have made the festival a major showcase for Bengali art and craftsmanship, with Kumartuli image-makers at its heart.",
      ] },
      { heading: "Bijaya", paragraphs: [
        "On Dashami married women smear vermilion on the goddess and on each other (sindur khela) before the immersion. Families then exchange Bijaya greetings and sweets, visiting elders to seek their blessings.",
      ] },
    ],
    faq: [
      { q: "Why is Durga Puja held in autumn?", a: "Bengali tradition holds that Rama worshipped Durga out of season (akal bodhon) before his battle with Ravana; the autumn puja follows this precedent, as told in Krittivas's Bengali Ramayana." },
      { q: "Is Durga Puja celebrated in Bangladesh?", a: "Yes. It is the largest festival of Bangladesh's Hindu community and is celebrated across the country." },
    ],
    related: ["/gods-and-goddesses/goddess-durga/", "/festivals/lakshmi-puja/", "/festivals/kali-puja/", "/religion/shaktism/", "/food/festival-foods/"],
    refs: ["unesco-durga-puja", "kinsley-goddesses", "banglapedia"],
  },
  {
    ...base, slug: "kali-puja", tradition: "shakta",
    title: "Kali Puja", titleBn: "কালীপূজা",
    answer: "Kali Puja is the worship of the goddess Kali on the new-moon night (amavasya) of the month of Kartik, usually in October or November, the same night as Diwali elsewhere in India. It is celebrated in Bengal with night-long worship, lamps and fireworks.",
    body: [
      { heading: "Ritual", paragraphs: [
        "The worship takes place at night, often continuing until dawn. Lamps are lit in homes, and in many households fourteen lamps are lit on the preceding night of Bhoot Chaturdashi to guide ancestral spirits, when fourteen leafy greens (choddo shaak) are also eaten.",
        "Offerings vary between households and temples, reflecting both devotional and Tantric traditions of Kali worship.",
      ] },
      { heading: "Kali Puja in Bengal", paragraphs: [
        "Kali Puja is the second great festival of the autumn season after Durga Puja. Major temples such as Kalighat, Dakshineswar and Tarapith draw very large crowds, and community pujas with tall images are a feature of towns such as Barasat.",
      ] },
    ],
    faq: [
      { q: "Is Kali Puja the same as Diwali?", a: "They fall on the same night; in Bengal the night is primarily dedicated to Kali, while much of India worships Lakshmi on Diwali." },
    ],
    related: ["/gods-and-goddesses/goddess-kali/", "/temples/kalighat/", "/temples/dakshineswar-kali-temple/", "/festivals/bhai-phonta/"],
    refs: ["mcdaniel-offering-flowers", "kinsley-goddesses"],
  },
  {
    ...base, slug: "saraswati-puja", tradition: "shakta",
    title: "Saraswati Puja", titleBn: "সরস্বতী পূজা",
    answer: "Saraswati Puja honours the goddess of learning and the arts on Vasant Panchami, the fifth day of the bright fortnight of Magh (January–February). It is especially celebrated by students in schools, colleges and homes across Bengal.",
    body: [
      { heading: "Observance", paragraphs: [
        "Books, pens and musical instruments are placed before the goddess, and students abstain from study for the day. Offerings include palash flowers, kul (jujube) fruit — traditionally not eaten before the puja — and yellow garments are popular.",
        "Many children perform hate khori, writing their first letters on this day.",
      ] },
      { heading: "A youthful festival", paragraphs: [
        "Educational institutions organise their own pujas, and the day has long been associated with young people's social life in Bengal.",
      ] },
    ],
    faq: [{ q: "Why do students not study on Saraswati Puja?", a: "Books are placed before the goddess to receive her blessing and are not used until the next day." }],
    related: ["/gods-and-goddesses/goddess-saraswati/"],
    refs: ["banglapedia"],
  },
  {
    ...base, slug: "lakshmi-puja", tradition: "shakta",
    title: "Kojagari Lakshmi Puja", titleBn: "কোজাগরী লক্ষ্মীপূজা",
    answer: "Kojagari Lakshmi Puja is the worship of the goddess Lakshmi on the full-moon night (Kojagari Purnima) following Durga Puja. It is primarily a household festival in Bengal, marked by alpana designs, the reading of the Lakshmi panchali and offerings of homemade sweets.",
    body: [
      { heading: "Household ritual", paragraphs: [
        "Women of the household draw alpana patterns, including Lakshmi's footprints leading into the home, and prepare offerings such as narkel naru (coconut sweets), khoi and fruits.",
        "The vernacular Lakshmi panchali is read aloud, and families keep vigil in keeping with the belief that the goddess visits those who are awake.",
      ] },
      { heading: "Regional variation", paragraphs: [
        "Customs differ between families of East Bengal (Bangal) and West Bengal (Ghoti) origin, in the form of the image, the offerings and the day of worship.",
      ] },
    ],
    faq: [{ q: "When is Lakshmi Puja in Bengal?", a: "On the full-moon night after Bijaya Dashami, about five days after Durga Puja ends." }],
    related: ["/gods-and-goddesses/goddess-lakshmi/", "/festivals/durga-puja/"],
    refs: ["banglapedia"],
  },
  {
    ...base, slug: "poila-boishakh", tradition: "secular",
    title: "Poila Boishakh — Bengali New Year", titleBn: "পয়লা বৈশাখ",
    answer: "Poila Boishakh is the first day of the Bengali calendar month of Boishakh and the Bengali New Year, falling on 14 or 15 April. It is celebrated by Bengalis of all faiths in West Bengal and Bangladesh with new clothes, music, food and the opening of new account books (haal khata).",
    body: [
      { heading: "Celebrations", paragraphs: [
        "Traders open fresh ledgers after worshipping Ganesha and Lakshmi and invite customers for sweets. Families wear new clothes and enjoy festive meals.",
        "In Dhaka the day is marked by the Chhayanaut musical programme at Ramna Batamul and the Mangal Shobhajatra procession, which UNESCO inscribed on its Representative List of Intangible Cultural Heritage in 2016.",
      ] },
      { heading: "The Bengali calendar", paragraphs: [
        "The origins of the Bangabda era are debated: it is commonly associated with the Mughal emperor Akbar's revenue calendar, while other traditions link it to Shashanka. Dear Bangali treats both as claims requiring evidence.",
      ] },
    ],
    faq: [{ q: "Why is Poila Boishakh on different days in India and Bangladesh?", a: "Bangladesh uses a revised, fixed calendar placing it on 14 April, while West Bengal follows the traditional almanac, which places it on 14 or 15 April." }],
    related: ["/gods-and-goddesses/lord-ganesha/", "/culture/folk-music/", "/food/bengali-cuisine/"],
    refs: ["banglapedia"],
  },
  {
    ...base, slug: "nabanna", tradition: "folk",
    title: "Nabanna — the New Rice Festival", titleBn: "নবান্ন",
    answer: "Nabanna, meaning 'new rice', is the harvest festival of rural Bengal, held in the month of Agrahayan (November–December) after the aman paddy is harvested. Families offer the first new rice to the gods and ancestors before eating it themselves.",
    body: [
      { heading: "Rites and foods", paragraphs: [
        "Newly harvested rice is prepared with milk, jaggery, fruit and other ingredients and offered first to deities, ancestors and even to crows, before the family shares it. Pithe (rice cakes) are prepared in many homes.",
      ] },
      { heading: "In culture", paragraphs: [
        "Nabanna is also the name of a landmark 1944 Bengali play by Bijon Bhattacharya, staged by the Indian People's Theatre Association, about the Bengal famine of 1943.",
      ] },
    ],
    faq: [{ q: "When is Nabanna celebrated?", a: "In the month of Agrahayan, after the main aman rice harvest." }],
    related: ["/culture/village-life/", "/festivals/poush-parbon/", "/food/festival-foods/", "/culture/bengali-theatre/"],
    refs: ["banglapedia"],
  },
  {
    ...base, slug: "jamai-shashthi", tradition: "folk",
    title: "Jamai Shashthi", titleBn: "জামাইষষ্ঠী",
    answer: "Jamai Shashthi is a Bengali family festival on the sixth day of the bright fortnight of Jyaishtha (May–June), when mothers-in-law honour their sons-in-law (jamai) with blessings, gifts and an elaborate meal. It developed from the worship of the goddess Shashthi, protector of children.",
    body: [
      { heading: "Ritual and feast", paragraphs: [
        "The mother-in-law keeps a fast and worships Shashthi, then blesses the son-in-law with a fan, paddy and durba grass and offers him a lavish meal of fish, meat, sweets and the season's mangoes and lychees.",
      ] },
      { heading: "Meaning", paragraphs: [
        "The goddess Shashthi is worshipped for the welfare of children; Jamai Shashthi links this to the well-being of the daughter's household through honouring her husband.",
      ] },
    ],
    faq: [{ q: "Who is the goddess Shashthi?", a: "A folk goddess who protects children and childbirth, often shown with a cat as her vahana." }],
    related: ["/culture/bengali-wedding/", "/family-traditions/bengali-kinship-terms/", "/food/festival-foods/"],
    refs: ["banglapedia"],
  },
  {
    ...base, slug: "bhai-phonta", tradition: "folk",
    title: "Bhai Phonta", titleBn: "ভাইফোঁটা",
    answer: "Bhai Phonta is the Bengali festival in which sisters pray for their brothers' long life by placing a mark (phonta) of sandalwood paste on their foreheads. It is held two days after Kali Puja, on the second day of the bright fortnight of Kartik.",
    body: [
      { heading: "The ritual", paragraphs: [
        "Sisters fast until the ceremony, then apply the phonta with the little finger while reciting a traditional rhyme invoking Yama and Yamuna. Brothers receive blessings and sweets and give gifts in return.",
        "The festival parallels Bhai Dooj elsewhere in India.",
      ] },
    ],
    faq: [{ q: "What is the story behind Bhai Phonta?", a: "Tradition links it to Yamuna's worship of her brother Yama, god of death, so that brothers might be protected from death." }],
    related: ["/festivals/kali-puja/", "/family-traditions/bengali-kinship-terms/"],
    refs: ["banglapedia"],
  },
  {
    ...base, slug: "rath-yatra", tradition: "vaishnava",
    title: "Rath Yatra in Bengal", titleBn: "রথযাত্রা",
    answer: "Rath Yatra is the chariot festival of Jagannath, held in the month of Asharh (June–July). In Bengal the most famous Rath Yatra is at Mahesh near Serampore, traditionally regarded as one of the oldest in the region.",
    body: [
      { heading: "The festival", paragraphs: [
        "Images of Jagannath, Balarama and Subhadra are drawn on chariots by devotees, symbolising their journey; the return journey (ulto rath) follows about a week later. Fairs with toys and papad-bhaja are a familiar part of Rath in Bengal.",
        "The Mahesh Rath Yatra appears in Bankim Chandra Chattopadhyay's novel Radharani. Claims about its founding date are traditional and await verification.",
      ] },
    ],
    faq: [{ q: "Where is the oldest Rath Yatra in Bengal?", a: "The Rath Yatra at Mahesh, Serampore, is traditionally regarded as the oldest; its exact founding date is not established." }],
    related: ["/religion/vaishnavism/", "/gods-and-goddesses/lord-krishna/"],
    refs: ["banglapedia"],
  },
  {
    ...base, slug: "charak-gajan", tradition: "folk",
    title: "Charak and Gajan", titleBn: "চড়ক ও গাজন",
    answer: "Gajan is a folk religious festival held in the last days of the Bengali month of Chaitra, devoted to Shiva, Dharmathakur or Neel depending on the locality, culminating in the Charak festival on Chaitra Sankranti, the last day of the year. Devotees (sannyasis) take vows and perform acts of penance and devotion.",
    body: [
      { heading: "The festival", paragraphs: [
        "Participants, often from agricultural and artisan communities, live as ascetics for the period of the festival. Processions, music, masks and dramatic performances accompany the rites.",
        "The Charak ritual, in which devotees were swung around a tall pole, is the best known element; its more extreme forms were restricted during the colonial period.",
      ] },
    ],
    faq: [{ q: "When is Charak?", a: "On Chaitra Sankranti, the last day of the Bengali year, usually 13 or 14 April." }],
    related: ["/religion/shaivism/", "/gods-and-goddesses/dharmathakur/", "/festivals/poila-boishakh/"],
    refs: ["banglapedia", "mcdaniel-offering-flowers"],
  },
  {
    ...base, slug: "eid-in-bengal", tradition: "islamic",
    title: "Eid in Bengal", titleBn: "বাংলায় ঈদ",
    answer: "Eid-ul-Fitr, marking the end of Ramadan, and Eid-ul-Adha, the festival of sacrifice, are the most important festivals for Bengali Muslims and the largest public holidays in Bangladesh. They are celebrated with congregational prayers, new clothes, family visits and festive food.",
    body: [
      { heading: "Eid-ul-Fitr", paragraphs: [
        "After the month of fasting, families gather for Eid prayers, give charity (fitra) and visit relatives. Shemai (vermicelli) and other sweets are traditional.",
        "Millions of people travel home from cities to villages for the holiday in Bangladesh.",
      ] },
      { heading: "Eid-ul-Adha", paragraphs: [
        "Known in Bengal as Qurbani Eid or Bakri Eid, it commemorates Ibrahim's willingness to sacrifice his son. Meat from the sacrifice is shared with relatives, neighbours and the poor.",
      ] },
    ],
    faq: [{ q: "What is eaten on Eid in Bengal?", a: "Shemai, firni, pulao, korma and many regional dishes, varying between families and regions." }],
    related: ["/religion/bengali-islam/", "/food/bengali-cuisine/"],
    refs: ["banglapedia"],
  },
  {
    ...base, slug: "poush-parbon", tradition: "folk",
    title: "Poush Parbon and Poush Sankranti", titleBn: "পৌষ পার্বণ",
    answer: "Poush Parbon is the winter harvest festival celebrated on Poush Sankranti, the last day of the month of Poush (mid-January). It is famous for pithe — rice-flour cakes and dumplings made with date-palm jaggery (nolen gur) and coconut.",
    body: [
      { heading: "Pithe-puli", paragraphs: [
        "Families make many kinds of pithe, such as patishapta, puli, chitoi and bhapa pithe. The festival coincides with Makar Sankranti elsewhere in India, and the Gangasagar Mela, where pilgrims bathe at the meeting of the Ganga and the sea, is held at this time.",
      ] },
      { heading: "Poush Mela", paragraphs: [
        "At Santiniketan, the Poush Mela fair held in the month of Poush is associated with the Tagore family's Brahmo tradition and with Visva-Bharati.",
      ] },
    ],
    faq: [{ q: "What is pithe?", a: "A family of Bengali rice-flour cakes, crepes and dumplings, often filled with coconut and jaggery." }],
    related: ["/food/bengali-sweets/", "/festivals/nabanna/", "/personalities/rabindranath-tagore/"],
    refs: ["banglapedia"],
  },
  {
    ...base, slug: "dol-jatra", tradition: "vaishnava",
    title: "Dol Jatra", titleBn: "দোলযাত্রা",
    answer: "Dol Jatra is the Bengali spring festival of colours held on the full moon of Phalgun (February–March), when images of Radha and Krishna are worshipped and people smear each other with coloured powder (abir). The day is also Gaura Purnima, the birth anniversary of Chaitanya Mahaprabhu.",
    body: [
      { heading: "Celebrations", paragraphs: [
        "Images of Radha-Krishna are placed on a decorated swing (dol), and devotees apply abir. On the previous night some communities light a bonfire, known as Nyara Pora or Chanchar.",
        "At Santiniketan, Rabindranath Tagore introduced Basanta Utsav, a spring celebration with song and dance that has become widely known.",
      ] },
    ],
    faq: [{ q: "How is Dol different from Holi?", a: "Dol is the Bengali form of the spring colour festival, with a strong Vaishnava character and a link to Chaitanya's birth anniversary; it usually falls a day before Holi in North India." }],
    related: ["/gods-and-goddesses/radha/", "/gods-and-goddesses/lord-krishna/", "/religion/gaudiya-vaishnavism/", "/temples/mayapur/"],
    refs: ["banglapedia"],
  },
];
