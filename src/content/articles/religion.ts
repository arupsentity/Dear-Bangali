import type { Article } from "@/lib/types";

const base = { section: "religion", kind: "religion", status: "fact_check_pending", updated: "2026-12-05" } as const;

export const RELIGION_ARTICLES: Article[] = [
  {
    ...base, slug: "shaktism", tradition: "shakta",
    title: "Shaktism in Bengal", titleBn: "বাংলার শাক্তধর্ম",
    answer: "Shaktism is the Hindu tradition that worships the divine as the Goddess (Shakti), in forms such as Durga, Kali, Chandi and Tara. It is one of the most influential religious currents in Bengal, shaping its major festivals, its devotional poetry and many of its most important temples.",
    body: [
      { heading: "What Shaktism teaches", paragraphs: [
        "In Shakta theology the Goddess is not merely the consort of a male god but the active power through which the universe is created, sustained and dissolved. She is approached both as a fierce protector who destroys evil and as a compassionate mother.",
        "Bengali Shaktism draws on Puranic literature, on Tantric ritual traditions and on a large body of vernacular devotional song. Scholars generally treat these strands as overlapping rather than separate.",
      ] },
      { heading: "Shaktism in Bengali life", paragraphs: [
        "The most visible expression of Shaktism in Bengal is the annual worship of Durga in autumn, followed by Lakshmi and Kali in the weeks after. Household and community worship of the Goddess continues throughout the year, and many villages have their own local goddess shrines.",
        "Devotional song addressed to the Goddess as Mother — the Shyama Sangeet tradition associated with poets such as Ramprasad Sen and Kamalakanta — is one of the distinctive contributions of Bengal to Shakta devotion.",
      ] },
      { heading: "Places and teachers", paragraphs: [
        "Several sites in Bengal are traditionally counted among the Shakti Peethas, places where, according to Puranic narrative, parts of the goddess Sati's body fell to earth. Lists of these sites vary between texts.",
        "In the nineteenth century the mystic Sri Ramakrishna, priest at the Dakshineswar Kali temple, became one of the best-known figures associated with Shakta devotion in Bengal.",
      ] },
    ],
    faq: [
      { q: "Is Shaktism the same as Tantra?", a: "No. Many Shakta practices draw on Tantric ritual, but a great deal of Shakta worship in Bengal — public pujas and devotional song, for example — is not Tantric in any technical sense." },
      { q: "Which goddesses are central to Bengali Shaktism?", a: "Durga and Kali are the most prominent, alongside Chandi, Tara, Jagaddhatri and many local goddesses." },
    ],
    related: ["/gods-and-goddesses/goddess-durga/", "/gods-and-goddesses/goddess-kali/", "/religion/shakta-tantra/", "/temples/kalighat/", "/temples/tarapith/", "/personalities/sri-ramakrishna/"],
    refs: ["kinsley-goddesses", "mcdaniel-offering-flowers", "banglapedia"],
  },
  {
    ...base, slug: "shaivism", tradition: "shaiva",
    title: "Shaivism in Bengal", titleBn: "বাংলার শৈবধর্ম",
    answer: "Shaivism is the Hindu tradition centred on the worship of Shiva. In Bengal, Shiva is worshipped widely in temples and homes, often as a lingam, and is closely linked to the Goddess as her consort, as well as to folk festivals such as Gajan and Charak.",
    body: [
      { heading: "Shiva in Bengal", paragraphs: [
        "Shiva temples are among the most common religious buildings in rural Bengal. Many villages maintain a Shiva shrine, and clusters of small Shiva temples built by landowning families are a familiar feature of the Bengali landscape.",
        "In Bengali religious culture Shiva often appears in a homely, approachable form — the ascetic householder married to Parvati, described affectionately in folk song and in the Mangalkavya literature.",
      ] },
      { heading: "Festivals and observances", paragraphs: [
        "Shivaratri, observed in the month of Phalgun, is kept by many devotees with fasting and night-long worship. The Gajan festival at the end of the Bengali year, culminating in Charak, is associated with Shiva in many places and with Dharmathakur in others.",
        "Unmarried women in Bengal have traditionally observed vows to Shiva in the hope of a good husband, a practice reflected in folk sayings and rituals.",
      ] },
      { heading: "Relationship with other traditions", paragraphs: [
        "In Bengal the boundary between Shaiva and Shakta worship is fluid: Shiva is usually worshipped alongside the Goddess, and many Shakti Peetha sites have an associated Shiva shrine known as the Bhairava.",
      ] },
    ],
    faq: [
      { q: "What is Gajan?", a: "Gajan is a folk religious festival held around the last days of the Bengali month of Chaitra, involving vows, processions and acts of devotion, associated with Shiva or Dharmathakur depending on the locality." },
    ],
    related: ["/gods-and-goddesses/lord-shiva/", "/festivals/charak-gajan/", "/religion/shaktism/", "/temples/bakreshwar/", "/temples/chandranath-temple-sitakunda/"],
    refs: ["banglapedia", "mccutchion-temples"],
  },
  {
    ...base, slug: "vaishnavism", tradition: "vaishnava",
    title: "Vaishnavism in Bengal", titleBn: "বাংলার বৈষ্ণবধর্ম",
    answer: "Vaishnavism is the Hindu tradition devoted to Vishnu and his incarnations, above all Krishna. In Bengal it is dominated by Gaudiya Vaishnavism, the devotional movement inspired by Chaitanya Mahaprabhu in the sixteenth century, which centres on loving devotion (bhakti) to Radha and Krishna.",
    body: [
      { heading: "Before Chaitanya", paragraphs: [
        "Vishnu worship in Bengal predates the sixteenth century: Vishnu images survive from the Pala and Sena periods, and the twelfth-century poet Jayadeva, traditionally associated with Bengal, composed the Gita Govinda on the love of Radha and Krishna.",
        "Medieval Bengali poets such as Chandidas and the Maithili poet Vidyapati, whose songs were widely sung in Bengal, gave the theme of Radha and Krishna a lasting place in Bengali devotional literature.",
      ] },
      { heading: "Kirtan and devotional life", paragraphs: [
        "The congregational singing of the names of God (nama-sankirtan) and the performance of padavali kirtan are central practices. Vaishnava households often keep a small shrine to Radha-Krishna or to Gopal, the child Krishna.",
        "Festivals such as Dol Jatra, Rath Yatra and Janmashtami are major occasions in the Vaishnava calendar in Bengal.",
      ] },
      { heading: "Wider influence", paragraphs: [
        "Vaishnava ideas deeply shaped Bengali literature, music and art. Esoteric offshoots such as the Sahajiya tradition, and the Baul singers, drew on Vaishnava imagery while developing distinct teachings.",
      ] },
    ],
    faq: [
      { q: "Who founded Gaudiya Vaishnavism?", a: "It traces its inspiration to Chaitanya Mahaprabhu (born in Nabadwip), whose followers, including the Goswamis of Vrindavan, systematised its theology." },
    ],
    related: ["/religion/gaudiya-vaishnavism/", "/gods-and-goddesses/lord-krishna/", "/gods-and-goddesses/radha/", "/personalities/chaitanya-mahaprabhu/", "/temples/mayapur/", "/festivals/dol-jatra/"],
    refs: ["dimock-hidden-moon", "banglapedia", "sen-sahitya"],
  },
  {
    ...base, slug: "shakta-tantra", tradition: "shakta",
    title: "Shakta Tantra in Bengal", titleBn: "বাংলার শাক্ত তন্ত্র",
    answer: "Shakta Tantra refers to ritual and meditative traditions that worship the Goddess through initiation, mantra, yantra and esoteric practice. Bengal has long been regarded as an important centre of Tantric Goddess worship, with sites such as Tarapith closely associated with Tantric practitioners.",
    body: [
      { heading: "Meaning and scope", paragraphs: [
        "Tantra is a broad term for a family of traditions that emphasise initiation by a guru, the use of mantras and sacred diagrams, and ritual practices aimed at both worldly well-being and spiritual liberation.",
        "Popular images of Tantra often exaggerate its transgressive elements. Much Tantric practice consists of disciplined daily ritual and meditation, and Tantric ritual elements are woven into ordinary Bengali temple worship.",
      ] },
      { heading: "Tantra in Bengal", paragraphs: [
        "Bengali authors produced important Tantric digests in the medieval and early modern period. Cremation-ground sites and goddess shrines associated with Tara and Kali became centres for Tantric practitioners (sadhakas).",
        "The nineteenth-century saint Bamakhepa of Tarapith is one of the best-remembered figures of this tradition in popular memory.",
      ] },
      { heading: "Scholarly perspectives", paragraphs: [
        "Scholars debate the origins and chronology of Tantric traditions. Dear Bangali distinguishes between documented history, scholarly interpretation and the traditional accounts held by practitioners.",
      ] },
    ],
    faq: [
      { q: "Is Tantra a separate religion?", a: "No. Tantra is a set of ritual and philosophical approaches found within Hindu, Buddhist and Jain traditions rather than a religion of its own." },
    ],
    related: ["/religion/shaktism/", "/gods-and-goddesses/goddess-kali/", "/temples/tarapith/"],
    refs: ["mcdaniel-offering-flowers", "kinsley-goddesses"],
  },
  {
    ...base, slug: "gaudiya-vaishnavism", tradition: "vaishnava",
    title: "Gaudiya Vaishnavism", titleBn: "গৌড়ীয় বৈষ্ণবধর্ম",
    answer: "Gaudiya Vaishnavism is the devotional Vaishnava tradition inspired by Chaitanya Mahaprabhu (1486–1534) of Nabadwip in Bengal. It teaches that loving devotion to Krishna, expressed especially through the chanting of the divine names, is the highest spiritual path; 'Gaudiya' refers to Gauda, an old name for Bengal.",
    timeline: [
      { date: "1486", label: "Traditional birth year of Chaitanya Mahaprabhu at Nabadwip", kind: "documented" },
      { date: "1534", label: "Traditional year of Chaitanya's passing at Puri", kind: "documented" },
      { date: "1966", label: "ISKCON, a modern Gaudiya organisation, founded in New York", kind: "documented" },
    ],
    body: [
      { heading: "Chaitanya and his followers", paragraphs: [
        "Chaitanya's ecstatic devotion and public kirtan drew a large following in Bengal and Odisha. His associates Nityananda and Advaita Acharya were central to the early movement in Bengal.",
        "The Six Goswamis of Vrindavan composed Sanskrit works that gave the movement a systematic theology, while Bengali biographies such as Krishnadasa Kaviraja's Chaitanya Charitamrita shaped its popular memory.",
      ] },
      { heading: "Teachings", paragraphs: [
        "Gaudiya theology regards Krishna as the supreme deity and understands Chaitanya, in traditional belief, as Krishna and Radha combined in one form. The relationship between the soul and God is described through the emotional moods of devotion.",
      ] },
      { heading: "Today", paragraphs: [
        "Nabadwip and Mayapur in Nadia district remain the most important Gaudiya pilgrimage centres. Gaudiya maths and missions, including ISKCON, have carried the tradition worldwide.",
      ] },
    ],
    faq: [
      { q: "What does 'Gaudiya' mean?", a: "It derives from Gauda, a historical name for a region of Bengal, and identifies the tradition's Bengali origins." },
      { q: "Where is the centre of Gaudiya Vaishnavism?", a: "Nabadwip and Mayapur in Nadia district, West Bengal, together with Vrindavan and Puri." },
    ],
    related: ["/religion/vaishnavism/", "/personalities/chaitanya-mahaprabhu/", "/temples/mayapur/", "/gods-and-goddesses/radha/", "/gods-and-goddesses/lord-krishna/"],
    refs: ["dimock-hidden-moon", "banglapedia"],
  },
  {
    ...base, slug: "bengali-islam", tradition: "islamic",
    title: "Islam in Bengal", titleBn: "বাংলায় ইসলাম",
    answer: "Islam has been present in Bengal since at least the thirteenth century and today the majority of Bengalis are Muslims, most of them in Bangladesh. Its history is closely connected with Sufi teachers, the Bengal Sultanate and the agrarian expansion of eastern Bengal, and it developed a rich Bengali-language devotional literature.",
    body: [
      { heading: "Arrival and growth", paragraphs: [
        "Muslim rule in Bengal is conventionally dated from the conquest of Nadia by Bakhtiyar Khalji's forces in the early thirteenth century. Over the following centuries, under the Bengal Sultanate and the Mughals, Islam spread widely, especially in the eastern delta.",
        "Historians have offered different explanations for the growth of Bengal's Muslim population. Richard Eaton's influential study links it to the extension of settled rice cultivation in the eastern delta, in which pioneers and holy men played prominent roles.",
      ] },
      { heading: "Sufis and pirs", paragraphs: [
        "Sufi saints are central to the religious landscape of Bengal. The shrines (dargahs) of figures such as Shah Jalal in Sylhet and Khan Jahan Ali in Bagerhat draw large numbers of visitors.",
        "Local holy figures known as pirs, some historical and some known mainly through legend, are venerated across communities. Figures such as Satya Pir and Bonbibi illustrate how religious traditions in Bengal have shared spaces and stories.",
      ] },
      { heading: "Literature and culture", paragraphs: [
        "Medieval Bengali Muslim poets such as Shah Muhammad Sagir and Alaol wrote narrative and devotional poetry in Bengali. In the twentieth century, Kazi Nazrul Islam composed both Islamic devotional songs and Hindu devotional songs.",
        "Eid-ul-Fitr, Eid-ul-Adha, Shab-e-Barat and Muharram are major observances among Bengali Muslims.",
      ] },
    ],
    faq: [
      { q: "When did Islam come to Bengal?", a: "Muslim political rule began in the early thirteenth century; contacts through trade may be earlier, but the evidence for that is limited." },
      { q: "Who was Shah Jalal?", a: "A Sufi saint associated with the conquest of Sylhet in the fourteenth century, whose shrine in Sylhet is one of the most visited in Bangladesh." },
    ],
    related: ["/temples/sixty-dome-mosque/", "/temples/adina-mosque/", "/festivals/eid-in-bengal/", "/folklore/bonbibi/", "/architecture/sultanate-architecture/", "/personalities/kazi-nazrul-islam/"],
    refs: ["eaton-rise-of-islam", "sarkar-hob-2", "banglapedia"],
  },
  {
    ...base, slug: "buddhism-in-bengal", tradition: "buddhist",
    title: "Buddhism in Bengal", titleBn: "বাংলায় বৌদ্ধধর্ম",
    answer: "Buddhism flourished in Bengal for many centuries and reached a high point under the Pala dynasty (8th–12th centuries), which patronised great monasteries such as Somapura Mahavihara at Paharpur. Buddhist communities continue today, especially among the Barua and hill peoples of the Chittagong region.",
    body: [
      { heading: "Pala patronage", paragraphs: [
        "The Pala kings were major patrons of Mahayana and Vajrayana Buddhism. Monasteries in Bengal and Bihar became centres of learning connected with Tibet and Southeast Asia.",
        "Somapura Mahavihara at Paharpur, attributed to the Pala king Dharmapala, is one of the largest Buddhist monasteries south of the Himalayas and is a UNESCO World Heritage Site.",
      ] },
      { heading: "Scholars and texts", paragraphs: [
        "Atisha Dipankara Srijnana, born in Bengal, travelled to Tibet in the eleventh century and became a highly revered teacher there. The Charyapada, the earliest known body of Bengali-related verse, consists of songs by Buddhist Siddhacharyas.",
      ] },
      { heading: "Decline and continuity", paragraphs: [
        "Buddhism declined in Bengal after the twelfth century, for reasons historians continue to discuss. It survived in the south-east, where Theravada Buddhism is practised today by Bengali-speaking Baruas and by communities such as the Chakma and Marma.",
      ] },
    ],
    faq: [
      { q: "What is Somapura Mahavihara?", a: "A great Buddhist monastery at Paharpur in Naogaon district, Bangladesh, built in the Pala period and listed by UNESCO as a World Heritage Site." },
    ],
    related: ["/temples/somapura-mahavihara/", "/dynasties/pala-dynasty/", "/literature/charyapada/"],
    refs: ["unesco-paharpur", "majumdar-hob-1", "banglapedia"],
  },
  {
    ...base, slug: "christianity-in-bengal", tradition: "christian",
    title: "Christianity in Bengal", titleBn: "বাংলায় খ্রিস্টধর্ম",
    answer: "Christianity arrived in Bengal with Portuguese traders in the sixteenth century and grew through Catholic and Protestant missions. The Serampore Mission of William Carey and his colleagues is remembered for its pioneering work in Bengali printing and education.",
    body: [
      { heading: "Early communities", paragraphs: [
        "Portuguese settlements at places such as Hooghly (Bandel) and Chittagong brought Catholic communities to Bengal. The church at Bandel is among the oldest churches in the region.",
        "Armenian merchants also established churches, including the Armenian Church of the Holy Nazareth in Kolkata.",
      ] },
      { heading: "Missions, print and education", paragraphs: [
        "The Baptist missionaries William Carey, Joshua Marshman and William Ward, based in Danish Serampore from 1800, printed Bengali books, translated scripture and founded Serampore College.",
        "Mission schools and colleges played a significant role in the spread of modern education in nineteenth-century Bengal.",
      ] },
      { heading: "Bengali Christians today", paragraphs: [
        "Bengali Christians form small but long-established communities in West Bengal and Bangladesh. Christmas, known in Bengali as Boro Din ('the big day'), is widely celebrated in Kolkata beyond the Christian community.",
      ] },
    ],
    faq: [
      { q: "Why is Serampore important?", a: "It was the base of the Serampore Mission, whose press was among the earliest to print books in Bengali type." },
    ],
    related: ["/history/european-settlements/", "/history/bengal-renaissance/", "/language/"],
    refs: ["banglapedia"],
  },
  {
    ...base, slug: "folk-religion-of-bengal", tradition: "folk",
    title: "Folk Religion of Bengal", titleBn: "বাংলার লোকধর্ম",
    answer: "Bengal's folk religion includes the worship of village deities, vows (brata) kept mainly by women, and devotion to figures such as Manasa, Shitala, Dharmathakur, Bonbibi and Satya Pir. These traditions often cross the boundaries of formal religion and are recorded in the Mangalkavya literature.",
    body: [
      { heading: "Village deities and vows", paragraphs: [
        "Many villages worship a local guardian deity — often a goddess — at a simple shrine under a tree or beside a pond. Bratas are ritual vows accompanied by a story (brata katha) and are traditionally kept by women for the welfare of the family.",
      ] },
      { heading: "Deities of the land", paragraphs: [
        "Manasa, goddess of snakes, and Shitala, associated with smallpox and disease, are among the most widely worshipped folk deities. In the western districts Dharmathakur has a large following, while in the Sundarbans Bonbibi protects those who enter the forest.",
        "Satya Pir, worshipped by both Hindus and Muslims (as Satyanarayan among many Hindus), shows how devotional practice in Bengal has blended traditions.",
      ] },
      { heading: "Literature of the folk deities", paragraphs: [
        "From roughly the fifteenth to the eighteenth centuries, poets composed Mangalkavyas — long narrative poems in praise of deities such as Manasa, Chandi and Dharma — which remain essential sources for understanding Bengali religious and social history.",
      ] },
    ],
    faq: [
      { q: "What is a brata?", a: "A ritual vow, usually kept by women, combining worship, fasting or offerings with the recitation of a traditional story." },
    ],
    related: ["/gods-and-goddesses/goddess-manasa/", "/gods-and-goddesses/shitala/", "/gods-and-goddesses/dharmathakur/", "/folklore/bonbibi/", "/folklore/manasa-mangal/", "/folklore/chandi-mangal/"],
    refs: ["mcdaniel-offering-flowers", "sen-sahitya", "banglapedia"],
  },
  {
    ...base, slug: "brahmo-samaj", tradition: "brahmo",
    title: "The Brahmo Samaj", titleBn: "ব্রাহ্মসমাজ",
    answer: "The Brahmo Samaj is a monotheistic reform movement founded in Calcutta in 1828 by Raja Ram Mohan Roy. It rejected image worship, campaigned for social reform and became one of the most influential forces in the Bengal Renaissance.",
    timeline: [
      { date: "1828", label: "Brahmo Sabha founded in Calcutta by Ram Mohan Roy", kind: "documented" },
      { date: "1866", label: "Split leading to the Brahmo Samaj of India under Keshab Chandra Sen", kind: "documented" },
      { date: "1878", label: "Sadharan Brahmo Samaj formed", kind: "documented" },
    ],
    body: [
      { heading: "Origins", paragraphs: [
        "Ram Mohan Roy drew on the Upanishads and on rational critique to argue for the worship of one formless God. After his death, Debendranath Tagore revitalised the movement through the Tattvabodhini Sabha and gave it a clearer organisational form.",
      ] },
      { heading: "Divisions", paragraphs: [
        "Disagreements over ritual and social reform led to divisions: the Adi Brahmo Samaj under Debendranath Tagore, the Brahmo Samaj of India under Keshab Chandra Sen, and the Sadharan Brahmo Samaj.",
      ] },
      { heading: "Influence", paragraphs: [
        "Brahmos were prominent in campaigns for women's education, against child marriage and for widow remarriage, and in literature, music and science. Rabindranath Tagore, son of Debendranath, grew up within the Brahmo milieu.",
      ] },
    ],
    faq: [
      { q: "Do Brahmos worship images?", a: "No. The Brahmo Samaj teaches the worship of one formless God and rejects image worship." },
    ],
    related: ["/personalities/raja-ram-mohan-roy/", "/personalities/rabindranath-tagore/", "/history/bengal-renaissance/"],
    refs: ["banglapedia"],
  },
];
